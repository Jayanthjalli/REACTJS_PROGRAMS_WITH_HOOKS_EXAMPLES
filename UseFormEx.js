
import { useForm } from "react-hook-form";

export default function UseFormEx() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          type="text"
          {...register("firstname", {
            required: "USERNAME IS REQUIRED"
          })}
          placeholder="FIRSTNAME"
        />

        {errors.firstname && (
          <p style={{ color: "red" }}>
            {errors.firstname.message}
          </p>
        )}

        <input
          type="text"
          {...register("email", {
            required: "EMAIL IS REQUIRED"
          })}
          placeholder="EMAIL"
        />

        {errors.email && (
          <p style={{ color: "red" }}>
            {errors.email.message}
          </p>
        )}

        <button type="submit">SUBMIT</button>

      </form>
    </div>
  );
}
