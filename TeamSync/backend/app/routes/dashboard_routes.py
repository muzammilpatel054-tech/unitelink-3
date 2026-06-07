from flask import Blueprint
from flask import jsonify

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)

from app.models.team_member import TeamMember
from app.models.task import Task

dashboard_bp = Blueprint(
    "dashboard",
    __name__,
    url_prefix="/api/dashboard"
)


@dashboard_bp.route("/", methods=["GET"])
@jwt_required()
def dashboard():

    user_id = get_jwt_identity()

    total_teams = TeamMember.query.filter_by(
        user_id=user_id
    ).count()

    total_tasks = Task.query.filter_by(
        assigned_to=user_id
    ).count()

    completed_tasks = Task.query.filter_by(
        assigned_to=user_id,
        status="completed"
    ).count()

    pending_tasks = Task.query.filter_by(
        assigned_to=user_id,
        status="pending"
    ).count()

    return jsonify({
        "total_teams": total_teams,
        "total_tasks": total_tasks,
        "completed_tasks": completed_tasks,
        "pending_tasks": pending_tasks
    }), 200