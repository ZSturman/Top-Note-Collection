import { useFormStatus } from "react-dom";

type ButtonProps = {
  text: string;
}

const Button: React.FC<ButtonProps> = ({ text }) => {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="bg-slate-100 text-blue-500 rounded px-3"
    >
      { text }
    </button>
  );
};

export default Button;
