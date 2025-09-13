import "./id.css"
function id(idcard){
    return(
        <div className="borders">
             <img src="girl.jpg" alt="girl image" />
            <p className="Name">{idcard.Name}</p>
            <p className="Course">{idcard.course}</p>
            <p className="roll">{idcard.roll}</p>
            <p className="group">{idcard.blood_group}</p>
            <p className="dob">{idcard.dob}</p>
           
        </div>
    )
}
export default id