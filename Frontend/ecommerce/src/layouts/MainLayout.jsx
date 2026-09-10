import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function MainLayout({searchTerm , setSearchTerm}) {
    return(
        <>
            <Navbar
                searchTerm = {searchTerm}
                setSearchTerm = {setSearchTerm}    
                />
            <Outlet/>
            <Footer/>
        </>
    )
}

export default MainLayout;

