import React from 'react';

const upcomingDetails = async ({params}) => {
    const { id } = await params;
    const res = await fetch(`http://localhost:8000/upcoming-event/${id}`);
    const data = await res.json();
    return (
        <div>
            <h1>{data.title}</h1>
            <p>{data.description}</p>
        </div>
    );
};

export default upcomingDetails;