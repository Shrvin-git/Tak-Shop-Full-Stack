import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import styles from "./ShowAll.module.css";

function ShowAll({ href = "/" }) {
  return (
    <Link className={styles.show_all} href={href}>
      مشاهده همه
      <FiArrowLeft />
    </Link>
  );
}

export default ShowAll;
