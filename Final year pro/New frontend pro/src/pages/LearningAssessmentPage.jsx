import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function LearningAssessmentPage() {
  const { courseId, setId } = useParams();
  const navigate = useNavigate();

  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  

  // ✅ 10 COURSE QUESTION BANKS (MCQs + Coding)
  const questionBank = {
    "artificial intelligence": {
      mcq: [
        {
          question: "What is the main goal of Artificial Intelligence?",
          options: [
            "To create machines that can think and learn",
            "To create faster hardware",
            "To replace databases",
            "To build mobile apps",
          ],
          answer: "To create machines that can think and learn",
        },
        {
          question: "Which algorithm is commonly used for classification?",
          options: ["Decision Tree", "Merge Sort", "Bubble Sort", "Dijkstra"],
          answer: "Decision Tree",
        },
        {
          question: "Which of these is an example of AI application?",
          options: ["Self-driving car", "Calculator", "Spreadsheet", "Mouse"],
          answer: "Self-driving car",
        },
        {
          question: "Which field of AI deals with language understanding?",
          options: ["NLP", "Computer Vision", "Robotics", "Deep Learning"],
          answer: "NLP",
        },
        {
          question: "Who is considered the father of AI?",
          options: ["Alan Turing", "Bill Gates", "Elon Musk", "Mark Zuckerberg"],
          answer: "Alan Turing",
        },
      ],
      code: [
        {
          question:
            "Write a Python function that classifies numbers as positive, negative, or zero.",
          solution: `def classify(n):\n  if n > 0:\n    return "Positive"\n  elif n < 0:\n    return "Negative"\n  else:\n    return "Zero"`,
        },
        {
          question:
            "Write Python code that uses if-else logic to predict weather conditions.",
          solution: `temp = 32\nif temp > 30:\n  print("Hot Day")\nelse:\n  print("Cool Day")`,
        },
      ],
    },

    "full stack": {
      mcq: [
        {
          question: "What does MERN stand for?",
          options: [
            "MongoDB, Express, React, Node",
            "MongoDB, Ember, React, Node",
            "MongoDB, Express, Redux, Node",
            "MySQL, Express, React, Node",
          ],
          answer: "MongoDB, Express, React, Node",
        },
        {
          question: "Which HTTP method is used to delete data?",
          options: ["GET", "POST", "DELETE", "PATCH"],
          answer: "DELETE",
        },
        {
          question: "Which hook is used for side effects in React?",
          options: ["useEffect", "useState", "useMemo", "useCallback"],
          answer: "useEffect",
        },
        {
          question: "Which Node.js module is used for creating a server?",
          options: ["http", "fs", "path", "crypto"],
          answer: "http",
        },
        {
          question: "Which of the following is a CSS framework?",
          options: ["Tailwind CSS", "Express", "React", "Node.js"],
          answer: "Tailwind CSS",
        },
      ],
      code: [
        {
          question: "Write a React component that displays 'Welcome to Full Stack Development!'.",
          solution: `function Welcome() {\n  return <h1>Welcome to Full Stack Development!</h1>;\n}`,
        },
        {
          question: "Write a simple Express.js route that returns 'Hello World'.",
          solution: `const express = require('express');\nconst app = express();\napp.get('/', (req, res) => res.send('Hello World'));\napp.listen(3000);`,
        },
      ],
    },

    "data science": {
      mcq: [
        {
          question: "Which library is used for data manipulation in Python?",
          options: ["Pandas", "React", "Flask", "TensorFlow"],
          answer: "Pandas",
        },
        {
          question: "Which library is used for data visualization?",
          options: ["Matplotlib", "React", "Flask", "TensorFlow"],
          answer: "Matplotlib",
        },
        {
          question: "Which of these is a supervised learning algorithm?",
          options: ["Linear Regression", "K-Means", "DBSCAN", "Apriori"],
          answer: "Linear Regression",
        },
        {
          question: "Which metric measures model accuracy?",
          options: ["R² Score", "Loss Function", "MAE", "Confusion Matrix"],
          answer: "R² Score",
        },
        {
          question: "What does CSV stand for?",
          options: [
            "Comma Separated Values",
            "Column Sheet Values",
            "Code Source Variable",
            "Custom Structured Variable",
          ],
          answer: "Comma Separated Values",
        },
      ],
      code: [
        {
          question: "Write Python code to calculate mean of numbers in a list.",
          solution: `data = [1,2,3,4,5]\nmean = sum(data)/len(data)\nprint(mean)`,
        },
        {
          question: "Write Python code to plot a line chart using Matplotlib.",
          solution: `import matplotlib.pyplot as plt\nplt.plot([1,2,3],[2,4,6])\nplt.show()`,
        },
      ],
    },

    cybersecurity: {
      mcq: [
        {
          question: "What does HTTPS stand for?",
          options: [
            "HyperText Transfer Protocol Secure",
            "HyperText Transfer Process Service",
            "High Transfer Text Protocol",
            "Hyper Terminal Transfer Process",
          ],
          answer: "HyperText Transfer Protocol Secure",
        },
        {
          question: "Which tool is used for penetration testing?",
          options: ["Kali Linux", "Photoshop", "Blender", "Node.js"],
          answer: "Kali Linux",
        },
        {
          question: "Which of the following is an example of malware?",
          options: ["Virus", "Firewall", "VPN", "Proxy"],
          answer: "Virus",
        },
        {
          question: "Which encryption standard is most used in Wi-Fi?",
          options: ["WPA2", "RSA", "SSL", "MD5"],
          answer: "WPA2",
        },
        {
          question: "What is the purpose of a firewall?",
          options: [
            "To filter network traffic",
            "To create viruses",
            "To store data",
            "To enhance graphics",
          ],
          answer: "To filter network traffic",
        },
      ],
      code: [
        {
          question: "Write a Python script to check if a given port is open.",
          solution: `import socket\ns = socket.socket()\nresult = s.connect_ex(('localhost', 80))\nprint('Open' if result == 0 else 'Closed')`,
        },
        {
          question: "Write Python code to hash a password using SHA256.",
          solution: `import hashlib\npwd = 'mypassword'\nprint(hashlib.sha256(pwd.encode()).hexdigest())`,
        },
      ],
    },

    "cloud computing": {
      mcq: [
        {
          question: "Which company provides AWS?",
          options: ["Amazon", "Google", "Microsoft", "IBM"],
          answer: "Amazon",
        },
        {
          question: "What does IaaS stand for?",
          options: [
            "Infrastructure as a Service",
            "Information as a System",
            "Interface as a Software",
            "Integration and Services",
          ],
          answer: "Infrastructure as a Service",
        },
        {
          question: "Which of these is NOT a cloud provider?",
          options: ["AWS", "Azure", "Google Cloud", "Oracle SQL Developer"],
          answer: "Oracle SQL Developer",
        },
        {
          question: "Which AWS service is used for object storage?",
          options: ["S3", "EC2", "Lambda", "EBS"],
          answer: "S3",
        },
        {
          question: "Which layer in cloud architecture handles APIs?",
          options: ["Application Layer", "Platform Layer", "Infrastructure Layer", "Middleware"],
          answer: "Application Layer",
        },
      ],
      code: [
        {
          question: "Write a shell command to list all S3 buckets.",
          solution: `aws s3 ls`,
        },
        {
          question: "Write Python code to connect to AWS S3 using boto3.",
          solution: `import boto3\ns3 = boto3.client('s3')\nfor b in s3.list_buckets()['Buckets']:\n  print(b['Name'])`,
        },
      ],
    },

    blockchain: {
      mcq: [
        {
          question: "Which is the first cryptocurrency?",
          options: ["Bitcoin", "Ethereum", "Litecoin", "Ripple"],
          answer: "Bitcoin",
        },
        {
          question: "What data structure is used in Blockchain?",
          options: ["Linked List", "Tree", "Hash Table", "Array"],
          answer: "Linked List",
        },
        {
          question: "Who created Bitcoin?",
          options: ["Satoshi Nakamoto", "Elon Musk", "Bill Gates", "Jeff Bezos"],
          answer: "Satoshi Nakamoto",
        },
        {
          question: "What does 'block' in blockchain contain?",
          options: ["Transactions", "Keys", "Nodes", "Contracts"],
          answer: "Transactions",
        },
        {
          question: "Which consensus mechanism does Bitcoin use?",
          options: ["Proof of Work", "Proof of Stake", "Delegated Proof", "Byzantine Fault"],
          answer: "Proof of Work",
        },
      ],
      code: [
        {
          question: "Write Python code to hash a block string using SHA256.",
          solution: `import hashlib\nblock = 'Block1'\nprint(hashlib.sha256(block.encode()).hexdigest())`,
        },
        {
          question: "Write a simple list structure to simulate a blockchain.",
          solution: `blockchain = []\nblockchain.append({'block':1, 'data':'Genesis'})\nprint(blockchain)`,
        },
      ],
    },

    "mobile development": {
      mcq: [
        {
          question: "Which framework is used for cross-platform app development?",
          options: ["Flutter", "React", "Vue", "Angular"],
          answer: "Flutter",
        },
        {
          question: "Which language is used in Android native apps?",
          options: ["Java", "Swift", "C#", "Python"],
          answer: "Java",
        },
        {
          question: "Which package manager is used in React Native?",
          options: ["npm", "yarn", "pip", "gradle"],
          answer: "npm",
        },
        {
          question: "What is the main UI widget in Flutter?",
          options: ["Widget", "Activity", "Fragment", "ViewController"],
          answer: "Widget",
        },
        {
          question: "Which tool is used for iOS development?",
          options: ["Xcode", "Android Studio", "VS Code", "IntelliJ"],
          answer: "Xcode",
        },
      ],
      code: [
        {
          question: "Write Flutter code to display 'Hello World'.",
          solution: `import 'package:flutter/material.dart';\nvoid main()=> runApp(MaterialApp(home:Text('Hello World')));`,
        },
        {
          question: "Write React Native code to show a button that prints 'Clicked!'.",
          solution: `import { Button } from 'react-native';\n<Button title="Click" onPress={()=>console.log('Clicked!')} />;`,
        },
      ],
    },

    design: {
      mcq: [
        {
          question: "Which design principle emphasizes balance?",
          options: ["Symmetry", "Contrast", "Hierarchy", "Whitespace"],
          answer: "Symmetry",
        },
        {
          question: "Which tool is used for UI design?",
          options: ["Figma", "Excel", "Git", "React"],
          answer: "Figma",
        },
        {
          question: "Which color model is used for digital screens?",
          options: ["RGB", "CMYK", "HSB", "LAB"],
          answer: "RGB",
        },
        {
          question: "Which typography term refers to spacing between letters?",
          options: ["Kerning", "Tracking", "Leading", "Weight"],
          answer: "Kerning",
        },
        {
          question: "Which software is popular for vector graphics?",
          options: ["Adobe Illustrator", "Photoshop", "After Effects", "Premiere"],
          answer: "Adobe Illustrator",
        },
      ],
      code: [
        {
          question: "Write HTML/CSS code for a centered button labeled 'Click Me'.",
          solution: `<button style="display:block;margin:20px auto;padding:10px 20px;">Click Me</button>`,
        },
        {
          question: "Write CSS to make all <p> tags blue and bold.",
          solution: `p {\n  color: blue;\n  font-weight: bold;\n}`,
        },
      ],
    },

    python: {
      mcq: [
        {
          question: "Which keyword is used to define a function?",
          options: ["def", "func", "define", "lambda"],
          answer: "def",
        },
        {
          question: "Which library is used for numerical computations?",
          options: ["NumPy", "Matplotlib", "Pandas", "Flask"],
          answer: "NumPy",
        },
        {
          question: "Which statement is used for exception handling?",
          options: ["try-except", "if-else", "switch", "catch"],
          answer: "try-except",
        },
        {
          question: "Which operator is used for exponentiation?",
          options: ["**", "^", "//", "*"],
          answer: "**",
        },
        {
          question: "Which method adds an element to a list?",
          options: ["append()", "push()", "add()", "insert()"],
          answer: "append()",
        },
      ],
      code: [
        {
          question: "Write Python code to reverse a string.",
          solution: `s = "hello"\nprint(s[::-1])`,
        },
        {
          question: "Write Python code to check if a number is even or odd.",
          solution: `n = 4\nprint("Even" if n % 2 == 0 else "Odd")`,
        },
      ],
    },

    "generative ai": {
      mcq: [
        {
          question: "Which model architecture powers ChatGPT?",
          options: ["Transformer", "CNN", "RNN", "GAN"],
          answer: "Transformer",
        },
        {
          question: "Which of the following generates images from text?",
          options: ["DALL·E", "BERT", "ResNet", "YOLO"],
          answer: "DALL·E",
        },
        {
          question: "Which model can generate music?",
          options: ["Jukebox", "GPT", "BERT", "YOLOv8"],
          answer: "Jukebox",
        },
        {
          question: "Which concept means generating content from prompts?",
          options: ["Prompt Engineering", "Data Cleaning", "Transfer Learning", "Augmentation"],
          answer: "Prompt Engineering",
        },
        {
          question: "Which library supports LLM fine-tuning?",
          options: ["Hugging Face Transformers", "OpenCV", "Pandas", "Keras CV"],
          answer: "Hugging Face Transformers",
        },
      ],
      code: [
        {
          question: "Write Python code using OpenAI API to generate text.",
          solution: `from openai import OpenAI\nclient = OpenAI()\nresponse = client.chat.completions.create(model='gpt-4', messages=[{'role':'user','content':'Hello!'}])\nprint(response.choices[0].message.content)`,
        },
        {
          question: "Write Python code using diffusers to generate an image from text.",
          solution: `from diffusers import StableDiffusionPipeline\npipe = StableDiffusionPipeline.from_pretrained('runwayml/stable-diffusion-v1-5')\nimage = pipe('A sunset over mountains').images[0]\nimage.show()`,
        },
      ],
    },
  };

  // ✅ Map Course ID → Course Name
  const courseMap = {
    1: "artificial intelligence",
    2: "full stack",
    3: "data science",
    4: "cybersecurity",
    5: "cloud computing",
    6: "blockchain",
    7: "mobile development",
    8: "design",
    9: "python",
    10: "generative ai",
  };

  const courseName = courseMap[courseId];
  const selectedQuestions = questionBank[courseName?.toLowerCase()];

  // ✅ Error Handling
  if (!selectedQuestions) {
    return (
      <div className="py-40 text-center text-xl text-red-600">
        ❌ No questions found for this course.
      </div>
    );
  }

  const handleAnswerChange = (qIndex, value) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: value }));
  };

  const handleSubmit = () => setShowResults(true);
  const handleBack = () => navigate(`/courses/${courseId}/enroll`);

  return (
    <div className="container mx-auto py-20 px-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 capitalize">
        {courseName} Assessment – Sessions {setId * 2 - 1} & {setId * 2}
      </h1>

      {/* MCQs */}
      <div className="space-y-6">
        {selectedQuestions.mcq.map((q, idx) => (
          <div key={idx} className="p-4 bg-white border rounded-xl shadow-sm">
            <p className="font-medium mb-2">{idx + 1}. {q.question}</p>
            {q.options.map((opt) => (
              <label key={opt} className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`mcq-${idx}`}
                  value={opt}
                  checked={answers[idx] === opt}
                  onChange={(e) => handleAnswerChange(idx, e.target.value)}
                  disabled={showResults}
                />
                {opt}
              </label>
            ))}
            {showResults && (
              <p
                className={`mt-2 text-sm font-semibold ${
                  answers[idx] === q.answer
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {answers[idx] === q.answer
                  ? "✅ Correct!"
                  : `❌ Correct Answer: ${q.answer}`}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Coding Questions */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold text-green-700 mb-4">
          💻 Coding Questions
        </h3>
        {selectedQuestions.code.map((q, idx) => (
          <div
            key={idx + 100}
            className="p-4 bg-white border rounded-xl shadow-sm mb-4"
          >
            <p className="font-medium mb-2">{idx + 6}. {q.question}</p>
            <textarea
              placeholder="Write your code here..."
              rows="4"
              className="w-full border p-2 rounded-md"
              onChange={(e) => handleAnswerChange(idx + 100, e.target.value)}
              disabled={showResults}
            />
            {showResults && (
              <div className="mt-2 text-sm bg-gray-100 p-2 rounded">
                <strong>💡 Sample Solution:</strong>
                <pre className="whitespace-pre-wrap text-sm text-gray-800 mt-1">
                  {q.solution}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Buttons */}
      {!showResults ? (
        <button
          onClick={handleSubmit}
          className="mt-8 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
        >
          Submit Assessment
        </button>
      ) : (
        <button
          onClick={handleBack}
          className="mt-8 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
        >
          ✅ Continue to Next Sessions
        </button>
      )}
    </div>
  );
}
