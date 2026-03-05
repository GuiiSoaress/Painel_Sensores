from flask import Flask, jsonify, render_template
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

def get_sensor_data():
    return {
        "temperatura": round(random.uniform(20,80), 2),
        "umidade": round(random.uniform(30, 90), 2),
        "pressao": round(random.uniform(900, 1100), 2 ),
        "luminosidade": round(random.uniform(100, 1000), 2),
        "co2": round(random.uniform(400, 2000), 2)
    }
    
#rota para a pagina inicial
@app.route("/")
def index():
    #Renderiza o html dentro da pasta templates
    return render_template("index.html")
    
    
@app.route('/sensores', methods=['GET'])
def sensores():
    return jsonify(get_sensor_data())

if __name__ == '__main__':
    app.run(debug=False)