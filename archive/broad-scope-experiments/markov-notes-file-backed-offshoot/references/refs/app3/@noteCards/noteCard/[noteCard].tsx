import { useNoteCardDetails } from "../context/context"

const ViewNoteCardDetails = () => {
  const { noteCardDetails } = useNoteCardDetails();

  return (
    <div>
     Display item details in a read-only format
    </div>
  );
}

export default ViewNoteCardDetails;
