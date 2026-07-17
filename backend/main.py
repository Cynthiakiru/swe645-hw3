# main.py
# Authors: Caroline Kung, Cynthia Kirupakaran
# Course: SWE645 - Component Based Software Development
# Purpose: FastAPI application with CRUD REST API endpoints for the Student Survey application.

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select
from typing import List
from models import Survey, SurveyCreate, SurveyRead
from database import create_db_and_tables, get_session

app = FastAPI(title="SWE645 Survey API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    create_db_and_tables()


@app.get("/")
def root():
    return {"message": "SWE645 Survey API is running"}


# CREATE
@app.post("/surveys/", response_model=SurveyRead, status_code=201)
def create_survey(survey: SurveyCreate, session: Session = Depends(get_session)):
    db_survey = Survey.from_orm(survey)
    session.add(db_survey)
    session.commit()
    session.refresh(db_survey)
    return db_survey


# READ ALL
@app.get("/surveys/", response_model=List[SurveyRead])
def get_surveys(session: Session = Depends(get_session)):
    surveys = session.exec(select(Survey)).all()
    return surveys


# READ ONE
@app.get("/surveys/{survey_id}", response_model=SurveyRead)
def get_survey(survey_id: int, session: Session = Depends(get_session)):
    survey = session.get(Survey, survey_id)
    if not survey:
        raise HTTPException(status_code=404, detail="Survey not found")
    return survey


# UPDATE
@app.put("/surveys/{survey_id}", response_model=SurveyRead)
def update_survey(survey_id: int, updated: SurveyCreate, session: Session = Depends(get_session)):
    survey = session.get(Survey, survey_id)
    if not survey:
        raise HTTPException(status_code=404, detail="Survey not found")
    survey_data = updated.dict(exclude_unset=True)
    for key, value in survey_data.items():
        setattr(survey, key, value)
    session.add(survey)
    session.commit()
    session.refresh(survey)
    return survey


# DELETE
@app.delete("/surveys/{survey_id}")
def delete_survey(survey_id: int, session: Session = Depends(get_session)):
    survey = session.get(Survey, survey_id)
    if not survey:
        raise HTTPException(status_code=404, detail="Survey not found")
    session.delete(survey)
    session.commit()
    return {"message": "Survey deleted"}
