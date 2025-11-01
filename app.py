from flask import Flask, render_template, request, redirect, url_for
import os, json

app = Flask(__name__)

USER_FILE = os.path.join(os.path.dirname(__file__), 'users.json')

if not os.path.exists(USER_FILE):
    with open(USER_FILE, 'w') as f:
        json.dump([], f)

def load_users():
    with open(USER_FILE, 'r') as f:
        return json.load(f)

def save_users(users):
    with open(USER_FILE, 'w') as f:
        json.dump(users, f)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/dishes')
def dishes():
    return render_template('dishes.html')

@app.route('/services')
def services():
    return render_template('services.html')

@app.route('/contact', methods=['GET','POST'])
def contact():
    return render_template('contact.html')

@app.route('/cart')
def cart():
    return render_template('cart.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    message = ""
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        users = load_users()
        for user in users:
            if user['username'] == username and user['password'] == password:
                return redirect(url_for('index'))
        message = "Invalid username or password!"
    return render_template('login.html', message=message)

@app.route('/register', methods=['GET', 'POST'])
def register():
    message = ""
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        users = load_users()
        if any(u['username'] == username for u in users):
            message = "Username already exists!"
        else:
            users.append({'username': username, 'password': password})
            save_users(users)
            return redirect(url_for('login'))
    return render_template('register.html', message=message)

if __name__ == "__main__":
    app.run(debug=True)



