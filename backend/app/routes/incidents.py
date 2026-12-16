from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import SessionLocal

router = APIRouter(prefix="/incidents", tags=["Incidents"])

useEffect(() => {
  fetch("http://127.0.0.1:8000/incidents")
    .then((res) => res.json())
    .then(setIncidents);
}, []);

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("", response_model=schemas.IncidentResponse, status_code=201)
def create_incident(data: schemas.IncidentCreate, db: Session = Depends(get_db)):
    incident = models.Incident(**data.model_dump())
    db.add(incident)
    db.commit()
    db.refresh(incident)
    return incident


@router.get("", response_model=List[schemas.IncidentResponse])
def list_incidents(
    status: Optional[str] = None,
    severity: Optional[str] = None,
    assigned_to: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(models.Incident)
    if status:
        query = query.filter(models.Incident.status == status)
    if severity:
        query = query.filter(models.Incident.severity == severity)
    if assigned_to:
        query = query.filter(models.Incident.assigned_to == assigned_to)
    return query.order_by(models.Incident.id.desc()).all()


# Must be above /{incident_id}, otherwise "stats" is read as an id
@router.get("/stats/summary")
def incident_stats(db: Session = Depends(get_db)):
    by_status = db.query(models.Incident.status, func.count()).group_by(models.Incident.status).all()
    by_severity = db.query(models.Incident.severity, func.count()).group_by(models.Incident.severity).all()
    return {
        "total": db.query(models.Incident).count(),
        "by_status": dict(by_status),
        "by_severity": dict(by_severity),
    }


@router.get("/{incident_id}", response_model=schemas.IncidentResponse)
def get_incident(incident_id: int, db: Session = Depends(get_db)):
    incident = db.get(models.Incident, incident_id)
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    return incident


@router.put("/{incident_id}", response_model=schemas.IncidentResponse)
def update_incident(incident_id: int, data: schemas.IncidentUpdate, db: Session = Depends(get_db)):
    incident = db.get(models.Incident, incident_id)
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(incident, field, value)
    db.commit()
    db.refresh(incident)
    return incident


@router.patch("/{incident_id}/resolve", response_model=schemas.IncidentResponse)
def resolve_incident(incident_id: int, db: Session = Depends(get_db)):
    incident = db.get(models.Incident, incident_id)
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    incident.status = "Resolved"
    db.commit()
    db.refresh(incident)
    return incident


@router.delete("/{incident_id}")
def delete_incident(incident_id: int, db: Session = Depends(get_db)):
    incident = db.get(models.Incident, incident_id)
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    db.delete(incident)
    db.commit()
    return {"message": f"Incident {incident_id} deleted"}