const POINTS_PER_CORRECT_ANSWER = 10;

export default class User {
    constructor(id, name, color) {
        this.id = id;
        this.name = name;
        this.color = color;
        this.score = 0;
        this.answers = [];
    }

    addScore(points) {
        this.score += points;
    }

    saveAnswer(question, selectedAnswer) {
        const skipped = selectedAnswer === null || selectedAnswer === undefined;
        const isCorrect = !skipped && selectedAnswer === question.correctAnswer;

        this.answers.push({
            questionId: question.id,
            question: question.question,
            options: question.answers,
            selectedAnswer: skipped ? null : selectedAnswer,
            correctAnswer: question.correctAnswer,
            isCorrect,
            skipped
        });

        if (isCorrect) {
            this.addScore(POINTS_PER_CORRECT_ANSWER);
        }

        return isCorrect;
    }

    getCorrectCount() {
        return this.answers.filter(answer => answer.isCorrect).length;
    }

    reset() {
        this.score = 0;
        this.answers = [];
    }
}
