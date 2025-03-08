import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { nanoid } from "nanoid";
import styles from "./ContactForm.module.css";

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .matches(
      /^[А-Яа-яЇїІіЄєҐґ' ]+$/,
      "Ім'я може містити тільки українські літери"
    )
    .min(3, "Ім'я повинно містити мінімум 3 символи")
    .max(50, "Ім'я повинно містити максимум 50 символів")
    .required("Обов'язкове поле"),
  number: Yup.string()
    .matches(
      /^\+380\d{9}$/,
      "Номер телефону повинен починатися з +380 і містити 9 цифр"
    )
    .required("Обов'язкове поле"),
});

const ContactForm = ({ onSubmit }) => {
  return (
    <Formik
      initialValues={{ name: "", number: "" }}
      validationSchema={validationSchema}
      onSubmit={(values, { resetForm }) => {
        onSubmit({ id: nanoid(), name: values.name, number: values.number });
        resetForm();
      }}
    >
      <Form className={styles.form}>
        <div>
          <label htmlFor="name">Name</label>
          <Field type="text" id="name" name="name" />
          <ErrorMessage name="name" component="div" className={styles.error} />
        </div>
        <div>
          <label htmlFor="number">Number</label>
          <Field type="tel" id="number" name="number" />
          <ErrorMessage
            name="number"
            component="div"
            className={styles.error}
          />
        </div>
        <button type="submit">Add contact</button>
      </Form>
    </Formik>
  );
};

export default ContactForm;
