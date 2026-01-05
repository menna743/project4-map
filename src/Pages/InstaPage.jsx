import { useRef, useState } from "react"

export default function InstaPage() {
    const amountInput = useRef()

    const [balance, setBalance] = useState(1000);
    const [transactions, setTransactions] = useState([
    ]
    );

    const deposit = () => {
        let amount = +amountInput.current.value;
        let newTransaction = {
            beforBalance: balance,
            type: 'deposit',
            amount: amount,
            afterBalance: balance + amount
        };
        setBalance(balance + amount)
        let copy = [...transactions];
        copy.push(newTransaction);
        setTransactions(copy);
        localStorage.setItem('balance', balance + amount);
        localStorage.setItem('transactions', JSON.stringify(copy));
        amountInput.current.value = ""
    };

    const withdra = () => {
        let amount = +amountInput.current.value;

        if (amount <= balance) {
            let newTransaction = {
                beforBalance: balance,
                type: 'withdraw',
                amount: amount,
                afterBalance: balance - amount,
            };

            let copy = [...transactions];
            copy.push(newTransaction);

            setTransactions(copy);
            setBalance(balance - amount);
            localStorage.setItem('balance', balance - amount);
           localStorage.setItem('transactions', JSON.stringify(copy));
        } else {
            alert('Insufficient balance');
        }
        amountInput.current.value = '';

    };

    return (
        <div className="container flex flex-col gap-4">
            <h1>Your Balance Is : {balance} EGP </h1>
            <input ref={amountInput} type="number" placeholder="please enter amount" className=" input" />
            <div className="flex gap-4">
                <button className="btn btn-primary" onClick={deposit}>Deposit </button>
                <button className="btn btn-error" onClick={withdra}>Withdraw</button>



            </div>
            <table className="table">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Befor Balance</th>
                        <th>Amount</th>
                        <th>Type</th>
                        <th>After balance</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        transactions.map((el, index) => {
                            return (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{el.beforBalance}</td>
                                    <td>{el.amount}</td>
                                    <td>{el.type}</td>
                                    <td>{el.afterBalance}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}
