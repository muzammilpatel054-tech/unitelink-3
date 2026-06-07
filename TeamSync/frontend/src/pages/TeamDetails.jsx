import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function TeamDetails() {

  const { teamId } = useParams();

  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {

    try {

      const response = await api.get(
        `/teams/${teamId}`
      );

      setTeam(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        Loading...
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold">
        {team.team_name}
      </h1>

      <p className="text-slate-400 mt-2">
        {team.description}
      </p>

      {/* Members */}

      <div className="mt-10 bg-slate-900 border border-slate-800 rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-4">
          Members
        </h2>

        {
          team.members?.map((member, index) => (

            <div
              key={index}
              className="flex justify-between border-b border-slate-800 py-3"
            >

              <span>
                {member.user_id}
              </span>

              <span>
                {member.role}
              </span>

            </div>

          ))
        }

      </div>

    </DashboardLayout>
  );
}

export default TeamDetails;