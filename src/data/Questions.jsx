const quizData = {
    "categories": [
        "HTML",
        "CSS",
        "JavaScript",
        "Mixed"
    ],
    "questions": [
        {
            "id": 1,
            "category": "HTML",
            "question": "What does HTML stand for?",
            "answers": [
                "High Text Machine Language",
                "Home Tool Markup Language",
                "Hyper Text Markup Language",
                "Hyperlinks Text Management Language"
            ],
            "correctAnswer": 2
        },
        {
            "id": 2,
            "category": "HTML",
            "question": "Which tag is used to create a hyperlink?",
            "answers": [
                "<link>",
                "<href>",
                "<url>",
                "<a>"
            ],
            "correctAnswer": 3
        },
        {
            "id": 3,
            "category": "HTML",
            "question": "Which tag is used for the largest heading?",
            "answers": [
                "<heading>",
                "<h1>",
                "<h6>",
                "<head>"
            ],
            "correctAnswer": 1
        },
        {
            "id": 4,
            "category": "HTML",
            "question": "Which tag creates a paragraph?",
            "answers": [
                "<p>",
                "<paragraph>",
                "<text>",
                "<pg>"
            ],
            "correctAnswer": 0
        },
        {
            "id": 5,
            "category": "HTML",
            "question": "Which attribute provides alternative text for an image?",
            "answers": [
                "alt",
                "title",
                "src",
                "href"
            ],
            "correctAnswer": 0
        },
        {
            "id": 6,
            "category": "HTML",
            "question": "Which tag is used to insert an image?",
            "answers": [
                "<image>",
                "<pic>",
                "<src>",
                "<img>"
            ],
            "correctAnswer": 3
        },
        {
            "id": 7,
            "category": "HTML",
            "question": "Which tag creates an unordered (bulleted) list?",
            "answers": [
                "<ol>",
                "<li>",
                "<ul>",
                "<list>"
            ],
            "correctAnswer": 2
        },
        {
            "id": 8,
            "category": "HTML",
            "question": "Which tag defines a list item?",
            "answers": [
                "<ul>",
                "<li>",
                "<item>",
                "<list>"
            ],
            "correctAnswer": 1
        },
        {
            "id": 9,
            "category": "HTML",
            "question": "Which tag inserts a line break?",
            "answers": [
                "<br>",
                "<lb>",
                "<break>",
                "<newline>"
            ],
            "correctAnswer": 0
        },
        {
            "id": 10,
            "category": "HTML",
            "question": "Which attribute specifies the URL of a link?",
            "answers": [
                "src",
                "href",
                "link",
                "url"
            ],
            "correctAnswer": 1
        },
        {
            "id": 11,
            "category": "HTML",
            "question": "Which tag creates a table row?",
            "answers": [
                "<td>",
                "<th>",
                "<tr>",
                "<row>"
            ],
            "correctAnswer": 2
        },
        {
            "id": 12,
            "category": "HTML",
            "question": "Which element is meant for the main navigation links of a page?",
            "answers": [
                "<navigation>",
                "<navbar>",
                "<links>",
                "<nav>"
            ],
            "correctAnswer": 3
        },
        {
            "id": 13,
            "category": "HTML",
            "question": "Which tag defines the title shown in the browser tab?",
            "answers": [
                "<head>",
                "<meta>",
                "<h1>",
                "<title>"
            ],
            "correctAnswer": 3
        },
        {
            "id": 14,
            "category": "HTML",
            "question": "Which declaration goes at the very top of an HTML5 document?",
            "answers": [
                "<!HTML5>",
                "<html5>",
                "<!DOCTYPE html>",
                "<?doctype html5?>"
            ],
            "correctAnswer": 2
        },
        {
            "id": 15,
            "category": "HTML",
            "question": "Which tag marks text as strongly important (usually bold)?",
            "answers": [
                "<strong>",
                "<bold>",
                "<bb>",
                "<heavy>"
            ],
            "correctAnswer": 0
        },
        {
            "id": 16,
            "category": "HTML",
            "question": "Which value of the type attribute makes an <input> a checkbox?",
            "answers": [
                "check",
                "checkbox",
                "tickbox",
                "box"
            ],
            "correctAnswer": 1
        },
        {
            "id": 17,
            "category": "HTML",
            "question": "Which tag creates a clickable button?",
            "answers": [
                "<click>",
                "<btn>",
                "<button>",
                "<press>"
            ],
            "correctAnswer": 2
        },
        {
            "id": 18,
            "category": "HTML",
            "question": "Which element holds the visible content of a page?",
            "answers": [
                "<head>",
                "<content>",
                "<footer>",
                "<body>"
            ],
            "correctAnswer": 3
        },
        {
            "id": 19,
            "category": "HTML",
            "question": "Which attribute makes a form field required?",
            "answers": [
                "mandatory",
                "required",
                "needed",
                "validate"
            ],
            "correctAnswer": 1
        },
        {
            "id": 20,
            "category": "HTML",
            "question": "Which tag embeds a video file?",
            "answers": [
                "<video>",
                "<movie>",
                "<media>",
                "<film>"
            ],
            "correctAnswer": 0
        },
        {
            "id": 21,
            "category": "CSS",
            "question": "What does CSS stand for?",
            "answers": [
                "Computer Style Sheets",
                "Creative Style System",
                "Cascading Style Sheets",
                "Colorful Style Sheets"
            ],
            "correctAnswer": 2
        },
        {
            "id": 22,
            "category": "CSS",
            "question": "Which property changes text color?",
            "answers": [
                "font-color",
                "color",
                "text-style",
                "background"
            ],
            "correctAnswer": 1
        },
        {
            "id": 23,
            "category": "CSS",
            "question": "Which property changes the background color?",
            "answers": [
                "background-color",
                "color",
                "bgcolor",
                "background-style"
            ],
            "correctAnswer": 0
        },
        {
            "id": 24,
            "category": "CSS",
            "question": "Which value makes an element a flex container?",
            "answers": [
                "position: flex",
                "flex: display",
                "layout: flex",
                "display: flex"
            ],
            "correctAnswer": 3
        },
        {
            "id": 25,
            "category": "CSS",
            "question": "Which selector targets an element by its ID?",
            "answers": [
                ".myId",
                "*myId",
                "myId",
                "#myId"
            ],
            "correctAnswer": 3
        },
        {
            "id": 26,
            "category": "CSS",
            "question": "Which selector targets elements by class?",
            "answers": [
                "#myClass",
                ".myClass",
                "*myClass",
                "myClass()"
            ],
            "correctAnswer": 1
        },
        {
            "id": 27,
            "category": "CSS",
            "question": "Which property sets the space inside an element, between content and border?",
            "answers": [
                "padding",
                "margin",
                "spacing",
                "border-gap"
            ],
            "correctAnswer": 0
        },
        {
            "id": 28,
            "category": "CSS",
            "question": "Which property sets the space outside an element's border?",
            "answers": [
                "padding",
                "outline",
                "margin",
                "spacing"
            ],
            "correctAnswer": 2
        },
        {
            "id": 29,
            "category": "CSS",
            "question": "Which property changes the font size?",
            "answers": [
                "font-size",
                "text-size",
                "font-style",
                "text-scale"
            ],
            "correctAnswer": 0
        },
        {
            "id": 30,
            "category": "CSS",
            "question": "Which property makes text bold?",
            "answers": [
                "font-bold",
                "text-weight",
                "font-style",
                "font-weight"
            ],
            "correctAnswer": 3
        },
        {
            "id": 31,
            "category": "CSS",
            "question": "Which property rounds the corners of an element?",
            "answers": [
                "corner-radius",
                "border-radius",
                "border-round",
                "round-corners"
            ],
            "correctAnswer": 1
        },
        {
            "id": 32,
            "category": "CSS",
            "question": "Which unit is relative to the width of the viewport?",
            "answers": [
                "px",
                "em",
                "vw",
                "pt"
            ],
            "correctAnswer": 2
        },
        {
            "id": 33,
            "category": "CSS",
            "question": "Which declaration centers text horizontally?",
            "answers": [
                "align-text: center",
                "text-align: center",
                "text-position: center",
                "font-align: center"
            ],
            "correctAnswer": 1
        },
        {
            "id": 34,
            "category": "CSS",
            "question": "Which property controls which overlapping element appears on top?",
            "answers": [
                "z-index",
                "layer",
                "stack-level",
                "depth"
            ],
            "correctAnswer": 0
        },
        {
            "id": 35,
            "category": "CSS",
            "question": "Which declaration hides an element but keeps its space in the layout?",
            "answers": [
                "display: none",
                "position: hidden",
                "visibility: hidden",
                "overflow: none"
            ],
            "correctAnswer": 2
        },
        {
            "id": 36,
            "category": "CSS",
            "question": "Which pseudo-class applies when the mouse is over an element?",
            "answers": [
                ":focus",
                ":active",
                ":over",
                ":hover"
            ],
            "correctAnswer": 3
        },
        {
            "id": 37,
            "category": "CSS",
            "question": "Which property sets the gap between flex or grid items?",
            "answers": [
                "margin-between",
                "item-space",
                "spacing",
                "gap"
            ],
            "correctAnswer": 3
        },
        {
            "id": 38,
            "category": "CSS",
            "question": "Which value makes an element a grid container?",
            "answers": [
                "grid: container",
                "display: grid",
                "position: grid",
                "layout: grid"
            ],
            "correctAnswer": 1
        },
        {
            "id": 39,
            "category": "CSS",
            "question": "Which property adds a shadow to an element's box?",
            "answers": [
                "box-shadow",
                "shadow",
                "element-shadow",
                "box-glow"
            ],
            "correctAnswer": 0
        },
        {
            "id": 40,
            "category": "CSS",
            "question": "Which at-rule is used for responsive styles on different screen sizes?",
            "answers": [
                "@screen",
                "@responsive",
                "@media",
                "@query"
            ],
            "correctAnswer": 2
        },
        {
            "id": 41,
            "category": "JavaScript",
            "question": "Which keyword declares a constant?",
            "answers": [
                "var",
                "let",
                "static",
                "const"
            ],
            "correctAnswer": 3
        },
        {
            "id": 42,
            "category": "JavaScript",
            "question": "Which method prints a message to the console?",
            "answers": [
                "console.log()",
                "print()",
                "writeConsole()",
                "message()"
            ],
            "correctAnswer": 0
        },
        {
            "id": 43,
            "category": "JavaScript",
            "question": "Which symbol is used for strict equality?",
            "answers": [
                "=",
                "===",
                "==",
                "!="
            ],
            "correctAnswer": 1
        },
        {
            "id": 44,
            "category": "JavaScript",
            "question": "Which method adds an item to the end of an array?",
            "answers": [
                "pop()",
                "shift()",
                "push()",
                "remove()"
            ],
            "correctAnswer": 2
        },
        {
            "id": 45,
            "category": "JavaScript",
            "question": "Which type represents true or false?",
            "answers": [
                "String",
                "Number",
                "Object",
                "Boolean"
            ],
            "correctAnswer": 3
        },
        {
            "id": 46,
            "category": "JavaScript",
            "question": "What does typeof \"hello\" return?",
            "answers": [
                "\"text\"",
                "\"string\"",
                "\"char\"",
                "\"word\""
            ],
            "correctAnswer": 1
        },
        {
            "id": 47,
            "category": "JavaScript",
            "question": "Which method removes the last item of an array?",
            "answers": [
                "pop()",
                "push()",
                "shift()",
                "unshift()"
            ],
            "correctAnswer": 0
        },
        {
            "id": 48,
            "category": "JavaScript",
            "question": "Which method converts a JSON string into an object?",
            "answers": [
                "JSON.stringify()",
                "JSON.object()",
                "JSON.parse()",
                "JSON.decode()"
            ],
            "correctAnswer": 2
        },
        {
            "id": 49,
            "category": "JavaScript",
            "question": "Which array method creates a new array by transforming every element?",
            "answers": [
                "map()",
                "forEach()",
                "filter()",
                "reduce()"
            ],
            "correctAnswer": 0
        },
        {
            "id": 50,
            "category": "JavaScript",
            "question": "Which array method returns only the elements that pass a test?",
            "answers": [
                "map()",
                "find()",
                "some()",
                "filter()"
            ],
            "correctAnswer": 3
        },
        {
            "id": 51,
            "category": "JavaScript",
            "question": "What is the value of 2 + \"2\" in JavaScript?",
            "answers": [
                "4",
                "\"22\"",
                "\"4\"",
                "NaN"
            ],
            "correctAnswer": 1
        },
        {
            "id": 52,
            "category": "JavaScript",
            "question": "Which keyword defines a function declaration?",
            "answers": [
                "func",
                "define",
                "function",
                "def"
            ],
            "correctAnswer": 2
        },
        {
            "id": 53,
            "category": "JavaScript",
            "question": "Which statement exits a loop early?",
            "answers": [
                "exit",
                "stop",
                "halt",
                "break"
            ],
            "correctAnswer": 3
        },
        {
            "id": 54,
            "category": "JavaScript",
            "question": "How do you write a single-line comment?",
            "answers": [
                "# comment",
                "<!-- comment -->",
                "// comment",
                "-- comment"
            ],
            "correctAnswer": 2
        },
        {
            "id": 55,
            "category": "JavaScript",
            "question": "Which array method returns the first element that matches a condition?",
            "answers": [
                "filter()",
                "find()",
                "includes()",
                "forEach()"
            ],
            "correctAnswer": 1
        },
        {
            "id": 56,
            "category": "JavaScript",
            "question": "Which operator means logical AND?",
            "answers": [
                "&&",
                "&",
                "and",
                "||"
            ],
            "correctAnswer": 0
        },
        {
            "id": 57,
            "category": "JavaScript",
            "question": "What does NaN stand for?",
            "answers": [
                "No assigned Number",
                "Null and None",
                "Negative and Null",
                "Not a Number"
            ],
            "correctAnswer": 3
        },
        {
            "id": 58,
            "category": "JavaScript",
            "question": "Which method selects an element by its id?",
            "answers": [
                "document.getElement()",
                "document.selectId()",
                "document.getElementById()",
                "document.findById()"
            ],
            "correctAnswer": 2
        },
        {
            "id": 59,
            "category": "JavaScript",
            "question": "Which keyword creates a block-scoped variable that can be reassigned?",
            "answers": [
                "var",
                "let",
                "const",
                "static"
            ],
            "correctAnswer": 1
        },
        {
            "id": 60,
            "category": "JavaScript",
            "question": "What does console.log(typeof null) print?",
            "answers": [
                "\"object\"",
                "\"null\"",
                "\"undefined\"",
                "\"number\""
            ],
            "correctAnswer": 0
        }
    ]
};

export default quizData;
