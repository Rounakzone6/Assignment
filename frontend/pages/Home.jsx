
import Books from "../src/components/Books";

const Home = ({ token }) => {
  return (
    <div>
      <Books token={token} />
    </div>
  );
};

export default Home;
