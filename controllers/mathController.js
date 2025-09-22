const path = require('path');

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

exports.solveTrigonometry = (req, res) => {
    try {
        let sideA, sideB;

        if (req.query.problem === '2') {
            sideA = 5;
            sideB = 12;
        } else {
            sideA = 7;
            sideB = 24;
        }

        const hypotenuse = Math.sqrt(sideA * sideA + sideB * sideB);

        if (!Number.isInteger(hypotenuse)) {
            return res.status(400).send("The sides do not form a Pythagorean triplet.");
        }

        const secC_num = hypotenuse;
        const secC_den = sideB;
        const cotA_num = sideA;
        const cotA_den = sideB;

        const final_num = secC_num + cotA_num;
        const final_den = secC_den;

        const commonDivisor = gcd(final_num, final_den);
        const simplified_num = final_num / commonDivisor;
        const simplified_den = final_den / commonDivisor;

        const templateData = {
            sideA, sideB, hypotenuse,
            acMinusBc: `${hypotenuse} - ${sideB} = ${hypotenuse - sideB}`,
            pythagoreanCheck: `${hypotenuse}² - ${sideB}² = ${sideA}²`,
            triplet: `${sideA}, ${sideB}, ${hypotenuse} is a Pythagorean triplet`,
            secC_num, secC_den, cotA_num, cotA_den,
            finalAnswer: `${simplified_num} / ${simplified_den}`
        };
        
        res.render('pythagorean', templateData);

    } catch (error) {
        console.error("Error in solveTrigonometry:", error);
        res.status(500).send("An internal server error occurred.");
    }
};

exports.solveCompoundInterest = (req, res) => {
    try {
        // --- DEBUG LOGS ---
        console.log("\n--- New Request for /solve/compound-interest ---");
        console.log("Query parameters received:", req.query);
        let principal, amount, timeInitial, timeFinal;

        if (req.query.problem === '2') {
             // --- DEBUG LOGS ---
            console.log("Condition MET: req.query.problem is '2'. Using Problem 2 values.");
            principal = 5000;
            amount = 6050;
            timeInitial = 2;
            timeFinal = 3;
        } else {
            // --- DEBUG LOGS ---
            console.log("Condition NOT MET. Using default Problem 1 values.");
            principal = 12000;
            amount = 20736;
            timeInitial = 3;
            timeFinal = 2;
        }
        
        const commonDivisor1 = gcd(amount, principal);
        const simplifiedNumerator = amount / commonDivisor1;
        const simplifiedDenominator = principal / commonDivisor1;
         // --- DEBUG LOGS ---
        console.log(`Step 1 (Simplification): ${simplifiedNumerator} / ${simplifiedDenominator}`);


        const rootNumerator = Math.round(Math.pow(simplifiedNumerator, 1 / timeInitial));
        const rootDenominator = Math.round(Math.pow(simplifiedDenominator, 1 / timeInitial));
        // --- DEBUG LOGS ---
        console.log(`Step 2 (Root): ${rootNumerator} / ${rootDenominator}`);

        const rateFractionNumerator = rootNumerator - rootDenominator;
        const rate = (rateFractionNumerator / rootDenominator) * 100;
        // --- DEBUG LOGS ---
        console.log(`Step 3 (Rate): ${rate}%`);

        const finalAmount = principal * Math.pow((1 + rate / 100), timeFinal);
        // --- DEBUG LOGS ---
        console.log(`Step 4 (Final Amount): ${finalAmount}`);

        const templateData = {
            principal, amount, timeInitial, timeFinal,
            simplifiedNumerator, simplifiedDenominator,
            rootNumerator, rootDenominator,
            rateFractionNumerator,
            rate: rate.toFixed(0),
            finalAmount: Math.round(finalAmount)
        };
        
        // --- DEBUG LOGS ---
        console.log("Final data being sent to template:", templateData);
        res.render('compoundInterest', templateData);

    } catch (error) {
        console.error("Error in solveCompoundInterest:", error);
        res.status(500).send("An internal server error occurred.");
    }
};

