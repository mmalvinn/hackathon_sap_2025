import os
from dotenv import load_dotenv
import mysql.connector
from langchain_openai import ChatOpenAI

# Load environment variables from .env
load_dotenv()

MYSQL_HOST = os.getenv("MYSQL_HOST")
MYSQL_USER = os.getenv("MYSQL_USER")
MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD")
MYSQL_DATABASE = os.getenv("MYSQL_DATABASE")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

def fetch_data_from_mysql(query):
    """Fetch rows from MySQL database."""
    query = "SELECT input FROM tb_byteme ORDER BY id DESC LIMIT 1"
    try:
        conn = mysql.connector.connect(
            host=MYSQL_HOST,
            user=MYSQL_USER,
            password=MYSQL_PASSWORD,
            database=MYSQL_DATABASE,
            port = 3306,
            use_pure=True
        )
        cursor = conn.cursor()
        cursor.execute(query)
        rows = cursor.fetchall()
        cursor.close()
        conn.close()
        return rows
    except Exception as e:
        print(f"MySQL error: {e}")
        return []

def process_with_openai(rows):
    """Send rows to OpenAI via LangChain and return response."""
    if not rows:
        return "No data retrieved from MySQL."

    input_text = "\n".join([str(row) for row in rows])
    llm = ChatOpenAI(model="gpt-3.5-turbo", api_key=OPENAI_API_KEY)
    response = llm.invoke(f"{input_text}")
    return response.content

if __name__ == "__main__":
    # Example query: change 'your_table' to your actual table name
    query = "SELECT input FROM tb_byteme ORDER BY id DESC LIMIT 1"
    rows = fetch_data_from_mysql(query)

    output = process_with_openai(rows)
    print(output)
