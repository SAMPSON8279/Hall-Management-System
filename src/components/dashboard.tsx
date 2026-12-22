export function Dashboard(){
    return<main>
        <div className="dashboard-welcome">
         <h1>Hostel Dashboard</h1>
         <h2>Welcome, Anna</h2>
        </div>

        <div className="complaint-summary">
            <div className="total">
              <h2 className="cardnumber">12</h2>
              <p className="cardtext">Total complaints</p>
            </div>

            <div className="pending">
              <h2 >12</h2>
              <p>Pending complaints</p>
            </div>
            <div className="in-progress">
              <h2>15</h2>
                <p>In-progress</p>
            </div>
            <div className="resolved">
               <h2>8</h2>
                <p>Resolved complaints</p>
            </div>
        </div>
    </main>
}   