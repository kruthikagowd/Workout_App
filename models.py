from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

# USER MODEL
class User(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    name = db.Column(
        db.String(100),
        nullable=False
    )

    email = db.Column(
        db.String(100),
        unique=True,
        nullable=False
    )

    password = db.Column(
        db.String(200),
        nullable=False
    )

# WORKOUT HISTORY MODEL
class WorkoutHistory(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    user_email = db.Column(
        db.String(100),
        nullable=False
    )

    goal = db.Column(
        db.String(100),
        nullable=False
    )

    bmi = db.Column(
        db.String(20),
        nullable=False
    )

    workout_plan = db.Column(
        db.Text,
        nullable=False
    )