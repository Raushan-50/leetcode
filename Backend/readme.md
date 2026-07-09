For Frontend :              For Backend :
HTML                          Node
CSS                           Express
JS                            MongoDB
React                         Redis
Tailwind

<Judge0: Robust, scalable, and open-source online code execution system that can be used to build a wide range of applications that need online code execution features. Some examples include competitive programming platforms, e-learning platforms, candidate assessment and recruitment platforms, online code editors, online IDEs, and many more.
It provide all language compiler>

<Docker is a platform that enables developers to build, ship, and run applications using containerization. It packages software into standardized units called containers, which include everything the software needs to run, such as code, libraries, runtime, and system tools. Docker helps to solve the "it works on my machine" problem by ensuring consistent application behavior across different environments. >

install Express & dotenv

put the .env file outside as it is golbal

validator: npm i validator

Generate a Random JET secreat key: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"  In terminal

To use redis go to is website login then connect using nodejs

<Day_04>
In this we use JUDGE0

we give judge0 our {language,code,input,output} then judge0 will run and checkif the code gives right output on that input

To know more go to JUDGE0 documentation
<Judge0 is a robust, scalable, and open-source online code execution system. You can use it to build a wide range of applications that need online code execution features. Some examples include competitive programming platforms, e-learning platforms, candidate assessment and recruitment platforms, online code editors, online IDEs, and many more.>
Inside JUDGE0 documentation we will go to submission and there exist more than 30 options

In here we have two types of submissions : either test each testcases one by one OR can give every testcase stored in one batch/array

<Axios: we use this instead of fetch API because axios is promise-based,which makes handling asynchronous requests easier with async/await.Also,it automatically transform JSON data,so you don't have to do response.json() like with fetch.It also gives error automatically without using any throw.>

<Day_5>

*make the base64_encoded in problemUtility false*
*Base64_encoded*

{
    "title":"Add Two Numbers",
    "description":"write a program that takes two integers as input and return their sum.",
    "difficulty":"easy",
    "tags":"array",
    "visibleTestCases":[
        {
            "input":"2 3",
            "output":"5",
            "explanation":"2 + 3 equals 5"
        },
        {
            "input":"-1 5",
            "output":"4",
            "explanation":"-1 + 5 equals 4"
        }
    ],
    "hiddenTestCases":[
        {
            "input":"10 20",
            "output":"30"
        },
        {
            "input":"100 250",
            "output":"350"
        }
    ],
     "startCode": [
    {
      "language": "python",
      "initialCode": "def add_two_numbers():\n    # Write your code here\n    pass"
    },
    {
      "language": "cpp",
      "initialCode": "#include<iostream>\nusing namespace std;\n\nint main() {\n    // Write your code here\n    return 0;\n}"
    },
  {
    "language": "java",
    "initialCode": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}"
  },
  {
    "language": "javascript",
    "initialCode": "// Write your code here\nfunction addTwoNumbers() {\n    \n}"
  }
  ],
  "referenceSolution": [
    {
      "language": "python",
      "completeCode": "def add_two_numbers():\n    a, b = map(int, input().split())\n    print(a + b)"
    },
    {
      "language": "cpp",
      "completeCode": "#include<iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}"
    },
  {
    "language": "java",
    "completeCode": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        System.out.println(a + b);\n    }\n}"
  },
  {
    "language": "javascript",
    "completeCode": "function addTwoNumbers() {\n    const fs = require('fs');\n    const input = fs.readFileSync('/dev/stdin').toString().trim().split(' ');\n    const a = parseInt(input[0]);\n    const b = parseInt(input[1]);\n    console.log(a + b);\n}"
  }
  ],
  "problemCreator": "60c72b2f9e7f8e6d88f1a2c5"

}

<Day_06>

In Mongoose (a MongoDB object modeling tool for Node.js), the option runValidators: true is used with update operations like findByIdAndUpdate, updateOne, updateMany, etc., to enforce schema validation rules during the update

*Pagination*
const page=2;
const limit=10;
const skip=(page-1)*limit;

Problem.find().skip(skip).limit(limit);

*Filter*
await Problem.find({difficulty:'easy',tags:'array'});

<Day_08>
*Populate* it gives the data of another DB if its own DB object is refering to an object id of that DB object 
like in user.js problemSolved have reference to the problem.js

<Day_09>

await Submission.deleteMany({userId});

this is the expandsion     
pre or post 
userSchema.post('findByOneAndDelete',async function (iserInfo){
  if(userInfo){
    await mongoose.model('submission').deleteMany({userId:userInfo._id});
  }
});

NOw to get all the submissions of a particular user we need to use indexing  B/B+ tree  for faster search
as our userId and problrmId are not unique
so in here we will create compound index

we think that make every field index to get/search anything easily but it will increase our data size and increase storage as these insexes also needs storage,each field will get their own index 
we can also make index in our schema by adding *index:true* but we cannot add index to all the schema
It is not necessary that the data to be indexed should be unique duplicate data can also have indexing
**How to create indexing**: in submission -> submissionSchema.index({userId:1,problemId:1});
1 is for to create its index in ascending order

         userId       problem id      order combination
           4             10           4   9
           6             8            4   10
           4             9            4   10
           4             10           5   7
           5             7            6   8
Benefit :  we can add queries on userId seperately also but not on problemId as it is not in sorted order like abc then we can do search on a , b , ab , abc  not on ac or bc
create submittedProblem in problemCreator and userProblem