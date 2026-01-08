import { useDispatch, useSelector } from "react-redux";
import { updateLeadStatus } from "../features/leads/leadSlice";
const statusStyles = {
  New: "bg-gray-400",
  Contacted: "bg-yellow-400",
  Converted: "bg-green-500",
};

const LeadList = () => {
  const dispatch = useDispatch();
  const { leads, loading, error } = useSelector((state) => state.leads);

  if (loading) return <p>Loading leads...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <table className="w-full border">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-2">Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((lead) => (
          <tr key={lead.id} className="border text-center">
            <td>{lead.name}</td>
            <td>{lead.email}</td>
            <td>{lead.phone}</td>
            <td>
              <select
                value={lead.status}
                className={`text-white px-2 py-1 rounded ${statusStyles[lead.status]}`}
                onChange={(e) =>
                  dispatch(
                    updateLeadStatus({
                      id: lead.id,
                      status: e.target.value,
                    })
                  )
                }
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Converted</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default LeadList;
