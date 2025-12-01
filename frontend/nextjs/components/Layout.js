import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.content}>{children}</div>
      <Footer />
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
};
