import React from 'react';
import Datebar from './dateBar';
import events from '../data/events';

const UpcomingEvents = () => {
    const event = events.find(
        (event) => event.year === "2027"
    );

    return (
        <div>
            <br />
            <div className='h-full flex flex-col justify-between'>
                <div>
                    <h1 className='text-2xl font-bold'>Upcoming Events</h1>
                    <p className='text-gray-700 pt-1'>
                        Join us and cheer us on in person!
                    </p>

                    {event && (
                        <Datebar
                            month={event.month}
                            date={event.date}
                            name={event.name}
                            location={event.location}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default UpcomingEvents;