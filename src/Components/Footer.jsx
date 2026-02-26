import React from "react";
function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2026 Dukaletu. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "40px",
    padding: "15px",
    textAlign: "center",
    background: "#eee",
  },
};

export default Footer;
