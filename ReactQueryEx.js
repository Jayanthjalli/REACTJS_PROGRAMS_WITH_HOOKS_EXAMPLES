
import { useQuery } from "@tanstack/react-query";

export default function ReactQueryEx() {

  const fetchStudent = async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Unable to get the data");
    }

    return response.json();
  };

  const {
    data,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["students"],
    queryFn: fetchStudent,
  });

  // Loading condition
  if (isLoading) {
    return <h1>Loading ..............</h1>;
  }

  // Error condition
  if (isError) {
    return <h1>Error .............. {error.message}</h1>;
  }

  return (
    <div>
      <h1>React Details - useQuery Hook</h1>

      {
        data.map(student => (
          <p key={student.id}>
            {student.id} - {student.name}
          </p>
        ))
      }
    </div>
  );
}
