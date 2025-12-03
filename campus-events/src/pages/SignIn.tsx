import React from "react";
import { useDispatch } from "react-redux";
import { signIn } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const SignIn: React.FC = () => {
  const dispatch = useDispatch();   
  const navigate = useNavigate();

  const initialValues = { name: "", email: "" };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
  });

  const handleSubmit = (values: typeof initialValues) => {
    // Fake login: create a random ID for the user
    const user = { id: Date.now().toString(), ...values };
    dispatch(signIn(user));
    navigate("/"); // redirect to Home after login
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Sign In</h2>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="flex flex-col gap-4">
            <div>
              <Field
                type="text"
                name="name"
                placeholder="Name"
                className="w-full p-2 border rounded"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <Field
                type="email"
                name="email"
                placeholder="Email"
                className="w-full p-2 border rounded"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 mt-2"
            >
              Sign In
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default SignIn;
