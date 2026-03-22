import './UserCard.css'

function UserCard({ user }) {
    return (
        <div className="user-card">
            <img className="user-card__image" src={user.image} alt={user.firstName}/>

            <div className="user-card__info">
                <p className="user-card__text">
                    <span className="user-card__label">First name:</span> {user.firstName}
                </p>
                <p className="user-card__text">
                    <span className="user-card__label">Last name:</span> {user.lastName}
                </p>
                <p className="user-card__text">
                    <span className="user-card__label">Age:</span> {user.age}
                </p>
                <p className="user-card__text">
                    <span className="user-card__label">Email:</span> {user.email}
                </p>
                <p className="user-card__text">
                    <span className="user-card__label">ID:</span> {user.id}
                </p>
            </div>
        </div>
    )
}

export default UserCard