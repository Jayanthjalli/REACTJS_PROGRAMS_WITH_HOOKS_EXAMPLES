import axios from "axios";

const url = "http://localhost:9999/student";

// CREATE
export const save = (stud) => {
    return axios.post(url + "/ss", stud);
};

// READ ALL
export const getAllStudents = () => {
    return axios.get(url + "/getAllStudent");
};

// READ BY ID
export const getStudentById = (id) => {
    return axios.get(url + "/" + id);
};

// UPDATE
export const updateStudent = (id, stud) => {
    return axios.put(url + "/update/" + id, stud);
};

// DELETE
export const deleteStudent = (id) => {
    return axios.delete(url + "/delete/" + id);
};

export default url;