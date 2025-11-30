#include <iostream>
using namespace std;

class BankAccount {
private:
    string accNum;
    double bal;

public:
    BankAccount(string n) {
        accNum = n;
        bal = 0;
    }

    void deposit(double amt) {
        bal += amt;
        cout << "Deposited: " << amt << endl;
    }

    void withdraw(double amt) {
        if (amt > bal)
            cout << "Insufficient balance." << endl;
        else {
            bal -= amt;
            cout << "Withdrawn: " << amt << endl;
        }
    }

    void checkBalance() {
        cout << "Current Balance: " << bal << endl;
    }
};

int main() {
    string num;
    cout << "Enter Account Number: ";
    cin >> num;

    BankAccount acc(num);

    int ch;
    double amt;

    do {
        cout << "\n1.Deposit\n2.Withdraw\n3.Check Balance\n4.Exit\nChoice: ";
        cin >> ch;

        if (ch == 1) {
            cout << "Enter amount: ";
            cin >> amt;
            acc.deposit(amt);
        }
        else if (ch == 2) {
            cout << "Enter amount: ";
            cin >> amt;
            acc.withdraw(amt);
        }
        else if (ch == 3) {
            acc.checkBalance();
        }
        else if (ch != 4) {
            cout << "Invalid choice." << endl;
        }

    } while (ch != 4);

    return 0;
}
