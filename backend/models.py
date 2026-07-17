# models.py
# Authors: Caroline Kung, Cynthia Kirupakaran
# Course: SWE645 - Component Based Software Development
# Purpose: Defines the Survey SQLModel data model for persisting in the database and for the API schema.

from typing import Optional
from sqlmodel import SQLModel, Field
from datetime import date


class Survey(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    last_name: str
    street_address: str
    city: str
    state: str
    zip: str
    telephone: str
    email: str
    date_of_survey: str
    campus_likes: str  # comma-separated: students, location, campus, atmosphere, dorm rooms, sports
    interest_source: str  # friends, television, internet, other
    recommend_likelihood: str  # Very Likely, Likely, Unlikely


class SurveyCreate(SQLModel):
    first_name: str
    last_name: str
    street_address: str
    city: str
    state: str
    zip: str
    telephone: str
    email: str
    date_of_survey: str
    campus_likes: str
    interest_source: str
    recommend_likelihood: str


class SurveyRead(SurveyCreate):
    id: int
