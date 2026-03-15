import React from 'react'; // Make sure to import React
import { useNoteCardDetails } from "../../context/context";

const EditNoteCardDetails = () => {
  const { noteCardDetails, setNoteCardDetails } = useNoteCardDetails();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNoteCardDetails({
      ...noteCardDetails,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      Create form fields for noteCard details, using handleChange to update state 
    </div>
  );
}

export default EditNoteCardDetails;
