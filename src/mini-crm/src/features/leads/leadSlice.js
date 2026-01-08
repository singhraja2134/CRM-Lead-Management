import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchLeads = createAsyncThunk(
  "leads/fetchLeads",
  async () => {
    return [
      { id: 1, name: "John Doe", status: "New" },
      { id: 2, name: "Jane Smith", status: "Contacted" },
    ];
  }
);

const initialState = {
  leads: [],
  status: "idle",
};

const leadSlice = createSlice({
  name: "leads",
  initialState,
  reducers: {
    
    addLead: (state, action) => {
      state.leads.push(action.payload);
    },

   
    updateLeadStatus: (state, action) => {
      const { id, status } = action.payload;
      const lead = state.leads.find((l) => l.id === id);
      if (lead) {
        lead.status = status;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeads.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.leads = action.payload;
      })
      .addCase(fetchLeads.rejected, (state) => {
        state.status = "failed";
      });
  },
});


export const { addLead, updateLeadStatus } = leadSlice.actions;
export default leadSlice.reducer;
