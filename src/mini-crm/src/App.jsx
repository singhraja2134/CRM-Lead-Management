import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchLeads } from "./features/leads/leadSlice";
import Header from "./components/Header";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchLeads());
  }, [dispatch]);

  return (
    <>
      <Header />
      <div className="p-4">
        <LeadForm />
        <LeadList />
      </div>
    </>
  );
};

export default App;
