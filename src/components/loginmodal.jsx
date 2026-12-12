import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
// Components
import LoginBtn from "./loginbtn.jsx";
// style
import styles from "./loginmodal.module.css";

/** Modal telling guests they must log in to view this content */
export default function LoginModal() {
  const dialogRef = useRef(null);
  const nav = useNavigate();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      closedby="any"
      aria-labelledby="login-modal-title"
      onClose={() => nav("/")} // Esc / close button / click outside -> back home
    >
      <form method="dialog" className={styles.content}>
        <h1 id="login-modal-title" className={styles.title}>
          Login required
        </h1>
        <p>Please log in with Google to view this listing.</p>
        <div className={styles.actions}>
          <LoginBtn className="btn" />
          <button type="submit" autoFocus>
            Close
          </button>
        </div>
      </form>
    </dialog>
  );
}
