class Calculator {
    constructor() {
        this.previousOperandElement = document.getElementById('previous-operand');
        this.currentOperandElement = document.getElementById('current-operand');
        this.clear();
        this.setupEventListeners();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
    }

    delete() {
        if (this.currentOperand === '0') return;
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = '0';
            this.shouldResetScreen = false;
        }

        if (number === '.' && this.currentOperand.includes('.')) return;
        
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '0') return;

        if (this.previousOperand !== '') {
            this.compute();
        }

        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '0';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert("Cannot divide by zero!");
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = this.roundResult(computation).toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;
    }

    roundResult(number) {
        return Math.round(number * 100000000) / 100000000;
    }

    getDisplayNumber(number) {
        if (number === '') return '';
        
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];

        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }

        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.textContent = this.getDisplayNumber(this.currentOperand);
        
        if (this.operation != null) {
            this.previousOperandElement.textContent = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.textContent = '';
        }
    }

    handleButtonClick(value, type) {
        // Add press animation
        event.target.classList.add('pressed');
        setTimeout(() => {
            event.target.classList.remove('pressed');
        }, 100);

        if (type === 'number') {
            this.appendNumber(value);
        } else if (type === 'operation') {
            this.chooseOperation(value);
        } else if (type === 'equals') {
            this.compute();
        } else if (type === 'clear') {
            this.clear();
        } else if (type === 'delete') {
            this.delete();
        }

        this.updateDisplay();
    }

    setupEventListeners() {
        // Button click events
        document.querySelectorAll('.btn-number').forEach(button => {
            button.addEventListener('click', () => {
                this.handleButtonClick(button.getAttribute('data-number'), 'number');
            });
        });

        document.querySelectorAll('.btn-operation').forEach(button => {
            button.addEventListener('click', () => {
                this.handleButtonClick(button.getAttribute('data-operation'), 'operation');
            });
        });

        document.querySelectorAll('[data-action="equals"]').forEach(button => {
            button.addEventListener('click', () => {
                this.handleButtonClick(null, 'equals');
            });
        });

        document.querySelectorAll('[data-action="clear"]').forEach(button => {
            button.addEventListener('click', () => {
                this.handleButtonClick(null, 'clear');
            });
        });

        document.querySelectorAll('[data-action="delete"]').forEach(button => {
            button.addEventListener('click', () => {
                this.handleButtonClick(null, 'delete');
            });
        });

        // Keyboard support
        document.addEventListener('keydown', (event) => {
            this.handleKeyboardInput(event);
        });
    }

    handleKeyboardInput(event) {
        if (event.key >= '0' && event.key <= '9') {
            this.handleButtonClick(event.key, 'number');
        } else if (event.key === '.') {
            this.handleButtonClick('.', 'number');
        } else if (event.key === '+' || event.key === '-') {
            this.handleButtonClick(event.key, 'operation');
        } else if (event.key === '*') {
            this.handleButtonClick('*', 'operation');
        } else if (event.key === '/') {
            event.preventDefault();
            this.handleButtonClick('÷', 'operation');
        } else if (event.key === 'Enter' || event.key === '=') {
            event.preventDefault();
            this.handleButtonClick(null, 'equals');
        } else if (event.key === 'Escape') {
            this.handleButtonClick(null, 'clear');
        } else if (event.key === 'Backspace') {
            this.handleButtonClick(null, 'delete');
        }
    }
}

// Theme switching functionality
function changeTheme(theme) {
    document.body.className = '';
    document.getElementById('calculator').className = 'calculator';
    
    if (theme === 'palette1') {
        document.body.classList.add('theme-palette1');
    } else if (theme === 'palette2') {
        document.body.classList.add('theme-palette2');
    } else if (theme === 'palette3') {
        document.body.classList.add('theme-palette3');
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const calculator = new Calculator();
    calculator.updateDisplay();
    
    // Set default theme
    changeTheme('palette1');
});