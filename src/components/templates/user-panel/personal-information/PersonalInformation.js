
"use client";

import UserPanelHeader from "@/components/modules/user-panel/UserPanelHeader";
import styles from "./PersonalInformation.module.css";
import { useState, useContext } from "react";
import { showSwal } from "@/utils/helper";
import { ProfileImageContext } from "@/context/ProfileImageContext";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiHash,
  FiEdit2,
  FiSave,
} from "react-icons/fi";

function PersonalInformation({ user }) {
  const { selectedImage } = useContext(ProfileImageContext);

  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [postalCode, setPostalCode] = useState(user.postalCode || "");

  const updateUserInfo = async (e, id) => {
    e.preventDefault();

    const formData = new FormData();

    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("address", address);
    formData.append("postalCode", postalCode);

    const res = await fetch(`/api/user/${id}`, {
      method: "PUT",
      body: formData,
    });

    const data = await res.json();

    if (res.status === 200) {
      showSwal(
        "موفق",
        "اطلاعات با موفقیت آپدیت شدند",
        "success",
        "فهمیدم",
        () => {
          window.location.reload();
        }
      );
    }
  };

  const fields = [
    {
      label: "نام",
      id: "firstName",
      value: firstName,
      onChange: setFirstName,
      icon: <FiUser />,
      type: "text",
    },
    {
      label: "نام خانوادگی",
      id: "lastName",
      value: lastName,
      onChange: setLastName,
      icon: <FiUser />,
      type: "text",
    },
    {
      label: "ایمیل",
      id: "email",
      value: email,
      onChange: setEmail,
      icon: <FiMail />,
      type: "email",
    },
    {
      label: "شماره تماس",
      id: "phone",
      value: phone,
      onChange: setPhone,
      icon: <FiPhone />,
      type: "tel",
    },
    {
      label: "آدرس",
      id: "address",
      value: address,
      onChange: setAddress,
      icon: <FiMapPin />,
      type: "text",
    },
    {
      label: "کد پستی",
      id: "postalCode",
      value: postalCode,
      onChange: setPostalCode,
      icon: <FiHash />,
      type: "text",
      inputMode: "numeric",
    },
  ];

  return (
    <div
      id={styles["main-info"]}
      className={`${styles["user-profile-content"]} ${styles["user-panel"]} ${styles["user-panel--active"]}`}
    >
      <UserPanelHeader
        title="اطلاعات فردی"
        desc="در این بخش می‌توانید اطلاعات فردی خود را مشاهده یا ویرایش کنید."
      />

      <form
        onSubmit={(e) => updateUserInfo(e, user._id)}
        id={styles["edit-info"]}
        className={styles["profile-form"]}
      >
        <div className={styles["form-section"]}>
         

          <div className={styles["form-grid"]}>
            {fields.map((field) => (
              <div className={styles["form-items"]} key={field.id}>
                <label htmlFor={field.id}>{field.label}</label>

                <div className={styles["input-wrapper"]}>
                  <div className={styles["input-icon"]}>
                    {field.icon}
                  </div>

                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    inputMode={field.inputMode}
                    value={field.value ?? ""}
                    onChange={(e) => field.onChange(e.target.value)}
                  />

                  <span className={styles["edit-btn"]}>
                    <FiEdit2 />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles["form-footer"]}>

          <button
            type="submit"
            className={styles.user_info_btn_update}
          >
            <FiSave />
            <span>ذخیره تغییرات</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default PersonalInformation;
