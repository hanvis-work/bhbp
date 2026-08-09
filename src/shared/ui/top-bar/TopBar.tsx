import { Link } from "react-router-dom";
import { Coins, Ticket } from "lucide-react";
import styles from "./TopBar.module.scss";

export function TopBar() {
  return (
    <header className={styles.bar}>
      <Link className={styles.brand} to="/" aria-label="BHBP — на главную">
        <span className={styles.name}>BHBP</span>
      </Link>
      <div className={styles.balances}>
        <span className={styles.balance}>
          <Coins
            aria-hidden="true"
            className={styles.coin}
            size={16}
            strokeWidth={2}
          />
          2 450
        </span>
        <span className={styles.balance}>
          <Ticket
            aria-hidden="true"
            className={styles.ticket}
            size={16}
            strokeWidth={2}
          />
          24
        </span>
      </div>
    </header>
  );
}
