function Cards({ users }) {
    return (
        <div className="cards-container">
            {users.map((user, index) => (
                <div
                    key={index}
                    className="card"
                >
                    <img
                        src={user.foto}
                        alt={user.name}
                    />

                    <h3>
                        {user.name}
                    </h3>
                    <p>
                        {user.tipoPessoa}
                    </p>

                    <p>
                        {user.pagamento}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default Cards;