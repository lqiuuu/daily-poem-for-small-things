from flask import Flask, request, jsonify
from flask_cors import CORS
from openai import OpenAI
import os
from datetime import datetime
from dotenv import load_dotenv
load_dotenv()



app = Flask(__name__)
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

CORS(app, supports_credentials=True)  # 允许所有跨域请求



def classify_emotion_with_gpt(emotion_input, lang="zh"):
    prompt = ""
    if lang == "en":
        prompt = f"""Classify the following English emotion word into one of the predefined emotion labels:
- sad
- happy
- excited
- calm
- nostalgic
- fear
- wonder

Emotion word: "{emotion_input}"

Only return the label exactly as written above. No explanation."""
    else:
        prompt = f"""请将下列中文情感词归类为以下情绪类别之一，并只返回其英文标签：
- sad
- happy
- excited
- calm
- nostalgic
- fear
- wonder

情感词：“{emotion_input}”

请只返回英文标签，不要输出其他内容。"""
    
    response = client.chat.completions.create(
        model="gpt-4.1-nano",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.0,
        max_tokens=10
    )
    return response.choices[0].message.content.strip().lower()


@app.route("/generate", methods=["GET", "POST"])
def generate_poem():
    lang = request.form.get("lang") or request.args.get("lang") or "zh"
    poem = None
    item = emotion = time = style_class = ""
    date = datetime.now().strftime("%Y年%m月%d日")

    if request.method == "POST":

        data = request.get_json()
        item = data["item"]
        emotion = data["emotion"]
        time = data["time"]
        lang = data.get("lang", "zh")

        style_class = classify_emotion_with_gpt(emotion, lang=lang)

        if lang == 'en':
            prompt = (f"You are a sensitive English poet who finds beauty in ordinary things. "
        f"Based on the object \"{item}\", the emotion \"{emotion}\", and the time \"{time}\", "
        f"write a single-line lyrical poem. Use the tone and style of the emotion \"{emotion}\", "
        f"but try not to mention the object or the emotion directly. Instead, express them through sensory or metaphorical hints. "
        f"Modern style. Try to rhyme. End with a period.")
        
        else:
            prompt = f"你是一位细腻的中文诗人，关注生活中的各种小事。请根据物品“{item}”、情感“{emotion}”与时间“{time}”创作一句咏物诗。要求以情感“{emotion}”的风格笔触。但是诗中尽量不要出现物品和情感的原文，根据感官和指代意义写。现代诗，尽量押韵。句号结尾。"

        response = client.chat.completions.create(
            model="gpt-4.1-nano",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.9,
            max_tokens=60
        )
        poem = response.choices[0].message.content.strip()
        

    return jsonify({
        "poem": poem,
        "item": item,
        "emotion": emotion,
        "time": time,
        "date": date,
        "style_class": style_class
    })

if __name__ == "__main__":
    app.run(debug=True, port=5001)
