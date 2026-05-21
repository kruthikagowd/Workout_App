import os

from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt

from flask_jwt_extended import (
    JWTManager,
    create_access_token
)

from models import db, User, WorkoutHistory

# LOAD ENV VARIABLES
load_dotenv()

app = Flask(__name__)
CORS(app)

bcrypt = Bcrypt(app)

# JWT CONFIG
app.config['JWT_SECRET_KEY'] = 'workout_secret_key_2026_super_secure'

jwt = JWTManager(app)

# DATABASE CONFIG
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

with app.app_context():
    db.create_all()

# HOME ROUTE
@app.route('/')
def home():

    return 'Database Connected ✅'

# REGISTER API
@app.route('/register', methods=['POST'])
def register():

    data = request.json

    # CHECK USER EXISTS
    existing_user = User.query.filter_by(
        email=data['email']
    ).first()

    if existing_user:

        return jsonify({
            'message': 'User already exists ❌'
        }), 400

    # HASH PASSWORD
    hashed_password = bcrypt.generate_password_hash(
        data['password']
    ).decode('utf-8')

    # CREATE USER
    new_user = User(
        name=data['name'],
        email=data['email'],
        password=hashed_password
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({
        'message': 'User Registered Successfully ✅'
    })

# LOGIN API
@app.route('/login', methods=['POST'])
def login():

    data = request.json

    # FIND USER
    user = User.query.filter_by(
        email=data['email']
    ).first()

    # USER NOT FOUND
    if not user:

        return jsonify({
            'message': 'User not found ❌'
        }), 404

    # PASSWORD CHECK
    if bcrypt.check_password_hash(
        user.password,
        data['password']
    ):

        # CREATE JWT TOKEN
        access_token = create_access_token(
            identity=user.email
        )

        return jsonify({
            'message': 'Login Successful ✅',
            'token': access_token,
            'name': user.name
        })

    return jsonify({
        'message': 'Invalid Password ❌'
    }), 401

# AI WORKOUT GENERATOR
@app.route('/generate-workout', methods=['POST'])
def generate_workout():

    data = request.json

    age = int(data['age'])
    weight = float(data['weight'])
    height = float(data['height'])
    goal = data['goal']

    # CURRENT USER
    current_user = data['user']

    # BMI CALCULATION
    height_m = height / 100
    bmi = weight / (height_m * height_m)

    # WEIGHT LOSS PLAN
    if goal == "Weight Loss":

        workout = f"""
🔥 WEIGHT LOSS PLAN

BMI: {bmi:.1f}

MONDAY
- 30 mins Running
- Jump Rope
- Push-ups

TUESDAY
- HIIT Workout
- Cycling
- Plank

WEDNESDAY
- Yoga
- Walking
- Stretching

THURSDAY
- Cardio
- Squats
- Lunges

FRIDAY
- Core Workout
- Mountain Climbers
- Burpees

DIET TIPS
- High protein diet
- Drink 3L water
- Avoid junk food
- Eat fruits & vegetables

FITNESS TIPS
- Sleep 8 hours
- Stay consistent
- Track calories
"""

    # MUSCLE GAIN PLAN
    elif goal == "Muscle Gain":

        workout = f"""
💪 MUSCLE GAIN PLAN

BMI: {bmi:.1f}

MONDAY
- Bench Press
- Push-ups
- Chest Workout

TUESDAY
- Back Workout
- Pull-ups
- Deadlifts

WEDNESDAY
- Leg Day
- Squats
- Lunges

THURSDAY
- Shoulder Workout
- Dumbbell Press
- Lateral Raises

FRIDAY
- Arm Workout
- Bicep Curls
- Tricep Dips

DIET TIPS
- High protein meals
- Eggs, chicken, milk
- Peanut butter
- Protein shakes

FITNESS TIPS
- Progressive overload
- Proper sleep
- Stay hydrated
"""

    # FITNESS PLAN
    else:

        workout = f"""
🏃 FITNESS PLAN

BMI: {bmi:.1f}

MONDAY
- Jogging
- Push-ups
- Stretching

TUESDAY
- Cycling
- Squats
- Yoga

WEDNESDAY
- Walking
- Plank
- Core Workout

THURSDAY
- Cardio
- Lunges
- Jump Rope

FRIDAY
- Full Body Workout
- Burpees
- Mountain Climbers

DIET TIPS
- Balanced diet
- More vegetables
- Stay hydrated

FITNESS TIPS
- Exercise daily
- Good sleep
- Maintain consistency
"""

    # SAVE WORKOUT HISTORY
    new_workout = WorkoutHistory(

        user_email=current_user,

        goal=goal,

        bmi=str(round(bmi, 1)),

        workout_plan=workout
    )

    db.session.add(new_workout)
    db.session.commit()

    return jsonify({
        'workout': workout
    })

# GET WORKOUT HISTORY
@app.route('/workout-history/<user>', methods=['GET'])
def get_workout_history(user):

    workouts = WorkoutHistory.query.filter_by(
        user_email=user
    ).all()

    history = []

    for workout in workouts:

        history.append({

            'goal': workout.goal,

            'bmi': workout.bmi,

            'workout_plan': workout.workout_plan
        })

    return jsonify(history)

if __name__ == '__main__':
    app.run(debug=True)