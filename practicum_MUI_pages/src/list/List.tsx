import Navbar from "../components/Navbar";
import CitiesGrid from "./components/CitiesGrid";
import Footer from "../components/Footer";
function List() {
  return (
    <div>
        <Navbar active="2"/>
        <CitiesGrid/>
        <Footer/>
    </div>
  );
}
export default List;