import { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext'
import useDebounce from '../hooks/useDebounce'
import UserCard from '../components/UserCard/UserCard'
import './UsersPage.css'

function UsersPage() {
    const { users, loading, error } = useContext(UserContext)
    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search, 500)

    const filteredUsers = users.filter((user) => {
        const fullSearch = debouncedSearch.toLowerCase()

        return (
            user.firstName.toLowerCase().includes(fullSearch) ||
            user.lastName.toLowerCase().includes(fullSearch)
        )
    })

    return (
        <div className="users-page">
            <h1 className="users-page__title">Users List</h1>

            <input className="users-page__input" type="text" placeholder="Search by first name or last name" value={search} onChange={(e) => setSearch(e.target.value)}/>

            {loading && <p className="users-page__message">Loading...</p>}
            {error && <p className="users-page__message">Error: {error}</p>}

            {!loading && !error && filteredUsers.length === 0 && (
                <p className="users-page__message">No users found</p>
            )}

            {!loading && !error && filteredUsers.length > 0 && (
                <div className="users-page__list">
                    {filteredUsers.map((user) => (<UserCard key={user.id} user={user} />))}
                </div>
            )}
        </div>
    )
}

export default UsersPage