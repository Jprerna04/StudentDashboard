function CourseCard(props){
    return(
        <>
        <h1>{props.courseName}</h1>
        <p>{props.courseInstructor}</p>
        <p>{props.duration}</p>
        <p>{props.level}</p>
        </>
    )
}

export default CourseCard;