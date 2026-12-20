import logo from "../assets/Frame 5.svg"

export function Sidebar(){
    return <aside> 
        {/*logo section*/}
<div className="sidebar-brand">
    <a href="#"><img src={logo} alt="Logo of hostle"/></a>
  
</div>
 {/*navigation section*/}

<div>
 <nav className="sidebar-nav" >
 <a href="#">Home</a>
 <a href="#">Issue a complaint</a>
 <a href="#">My complaints</a>
 <a href="#">Settings</a>
 
    </nav>
    </div>
</aside>

}   