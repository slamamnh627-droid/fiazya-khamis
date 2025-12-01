document.addEventListener('DOMContentLoaded', () => {
    const equationType = document.getElementById('equation-type');
    const dynamicInputs = document.getElementById('dynamic-inputs');
    const solveButton = document.getElementById('solve-button');
    const solutionResult = document.getElementById('solution-result');
    const explanationResult = document.getElementById('explanation-result');

    // --- 1. دالة عرض حقول الإدخال بناءً على النوع المختار ---
    function renderInputs(type) {
        let htmlContent = '';
        if (type === 'logarithm') {
            htmlContent = `
                <div class="input-group">
                    <label for="base">الأساس (b) - مثال: 2:</label>
                    <input type="number" id="base" value="2" required>
                </div>
                <div class="input-group">
                    <label for="result">الناتج (y) - مثال: 3:</label>
                    <input type="number" id="result" value="3" required>
                </div>
            `;
        } else if (type === 'trigonometry') {
            htmlContent = `
                <div class="input-group">
                    <label for="trig-function">اختر الدالة المثلثية:</label>
                    <select id="trig-function">
                        <option value="sin">جيب (sin)</option>
                        <option value="cos">جيب التمام (cos)</option>
                        <option value="tan">ظل (tan)</option>
                    </select>
                </div>
                <div class="input-group">
                    <label for="angle">الزاوية بالدرجات (مثال: 45، 90):</label>
                    <input type="number" id="angle" value="45" required>
                </div>
            `;
        } else if (type === 'fraction') {
            htmlContent = `
                <div class="input-group">
                    <label for="whole-number">العدد الصحيح (اختياري - مثال: 1):</label>
                    <input type="number" id="whole-number" value="0">
                </div>
                <div class="input-group">
                    <label for="numerator">البسط (Numerator - مثال: 2):</label>
                    <input type="number" id="numerator" value="2" required>
                </div>
                <div class="input-group">
                    <label for="denominator">المقام (Denominator - مثال: 3):</label>
                    <input type="number" id="denominator" value="3" required>
                </div>
            `;
        } else if (type === 'root') {
             htmlContent = `<p>هذا القسم قيد التطوير. سيتم إضافته قريبًا بتصميم زهري راقٍ!</p>`;
        }
        dynamicInputs.innerHTML = htmlContent;
    }

    renderInputs(equationType.value);
    equationType.addEventListener('change', (e) => {
        renderInputs(e.target.value);
    });
    // --- نهاية دالة عرض حقول الإدخال ---


    // --- 2. دالة حل اللوغاريتمات ---
    function solveLogarithm(base, result) {
        if (base <= 0 || base === 1) {
            return { 
                solution: "\\text{خطأ: الأساس يجب أن يكون } b > 0 \\text{ و } b \\ne 1.", 
                explanation: '<span dir="rtl">يرجى تصحيح قيمة الأساس (Base).</span>' 
            };
        }
        
        const x = Math.pow(base, result);
        
        const equationHTML = `<span dir="ltr">\\log_{${base}}(x) = ${result}</span>`;
        const explanation = `
            <span dir="rtl">المعادلة التي تم إدخالها هي:</span> ${equationHTML} <br>
            <span dir="rtl">الخطوة 1: نستخدم العلاقة الأساسية للوغاريتمات للتحويل إلى صورة أسية:</span> \\quad \\log_{b}(x) = y \\implies x = b^y <br>
            <span dir="rtl">الخطوة 2: نعوض بالقيم المدخلة:</span> \\quad x = ${base}^{${result}} <br>
            <span dir="rtl">الخطوة 3: نحسب القوة لنجد الحل:</span> \\quad x = ${x}
        `;
        
        return { 
            solution: `x = ${x}`, 
            explanation: explanation 
        };
    }

    // --- 3. دالة حل الدوال المثلثية (تضمين الشكلين الدائري والستيني والقيمة الدقيقة) ---
    function solveTrigonometry(func, angle) {
        // قاموس القيم المشهورة مع الراديان (الشكل الدائري)
        const specialAngles = {
            0:   { rad: '0', sin: '0', cos: '1', tan: '0' },
            30:  { rad: '\\frac{\\pi}{6}', sin: '\\frac{1}{2}', cos: '\\frac{\\sqrt{3}}{2}', tan: '\\frac{1}{\\sqrt{3}}' },
            45:  { rad: '\\frac{\\pi}{4}', sin: '\\frac{1}{\\sqrt{2}}', cos: '\\frac{1}{\\sqrt{2}}', tan: '1' },
            60:  { rad: '\\frac{\\pi}{3}', sin: '\\frac{\\sqrt{3}}{2}', cos: '\\frac{1}{2}', tan: '\\sqrt{3}' },
            90:  { rad: '\\frac{\\pi}{2}', sin: '1', cos: '0', tan: '\\text{غير مُعرّف}' }
        };

        if (specialAngles[angle]) {
            // إذا كانت الزاوية من الزوايا المشهورة
            const values = specialAngles[angle];
            const value = values[func];
            const radian = values['rad'];
            
            const explanation = `
                <span dir="rtl">الخطوة 1: التعرف على الزاوية كزاوية خاصة.</span> <br>
                <span dir="rtl">الزاوية المدخلة بالشكل الستيني:</span> ${angle}^{\\circ} \\quad <span dir="rtl">وبالشكل الدائري (الراديان):</span> ${radian} \\text{ rad} <br>
                <span dir="rtl">الخطوة 2: إيجاد القيمة الدقيقة للدالة المطلوبة (${func}):</span>
            `;
            
            return {
                solution: `${func}(${angle}^{\\circ}) = ${value}`,
                explanation: explanation
            };
        } else {
            // إذا لم تكن الزاوية مشهورة، نعود للتقريب
            const radians = angle * (Math.PI / 180);
            let result = 0;
            
            switch (func) {
                case 'sin': result = Math.sin(radians).toFixed(4); break;
                case 'cos': result = Math.cos(radians).toFixed(4); break;
                case 'tan': result = Math.tan(radians).toFixed(4); break;
            }
            
            const explanation = `
                <span dir="rtl">الزاوية ${angle}^{\\circ} ليست من الزوايا الخاصة، لذلك نحسب القيمة التقريبية.</span> <br>
                <span dir="rtl">الشكل الدائري (الراديان) للزاوية:</span> \\quad ${radians.toFixed(4)} \\text{ rad} <br>
                <span dir="rtl">الحل التقريبي هو:</span>
            `;

            return {
                solution: `${func}(${angle}^{\\circ}) \\approx ${result}`,
                explanation: explanation
            };
        }
    }

    // --- 4. دالة حل الكسور (العدد الصحيح، البسط، المقام) ---
    function solveFraction(whole, num, den) {
        if (den === 0) {
            return {
                solution: "\\text{خطأ: المقام لا يمكن أن يكون صفر.}",
                explanation: '<span dir="rtl">المقام يجب أن يكون قيمة أكبر من الصفر.</span>'
            };
        }

        if (num === 0 && whole === 0) {
             return { solution: '0', explanation: '<span dir="rtl">البسط والعدد الصحيح صفر، فالنتيجة صفر.</span>' };
        }
        
        let explanation = `<span dir="rtl">الكسر المدخل هو:</span> `;
        let inputFractionLaTeX = (whole > 0) 
            ? `${whole}\\frac{${num}}{${den}}`
            : `\\frac{${num}}{${den}}`;
        explanation += inputFractionLaTeX + ' <br>';


        // Conversion (Mixed to Improper)
        let improperNum = (whole * den) + num;
        let solution = `\\frac{${num}}{${den}}`; // Default simple fraction
        
        if (whole > 0) {
            explanation += `<span dir="rtl">الخطوة 1: تحويل العدد الكسري إلى كسر غير حقيقي (إذا وجد عدد صحيح).</span> <br>`;
            explanation += `<span dir="rtl">نضرب العدد الصحيح في المقام ونضيف البسط:</span> \\quad ${whole} \\times ${den} + ${num} = ${improperNum} <br>`;
            solution = `${whole}\\frac{${num}}{${den}} \\quad \\text{يساوي} \\quad \\frac{${improperNum}}{${den}}`;
        } else {
            explanation += `<span dir="rtl">الخطوة 1: الكسر المدخل هو كسر بسيط.</span> <br>`;
            solution = `\\frac{${num}}{${den}}`;
        }
        
        // Final Solution (Focusing on the structure and conversion)
        explanation += `<span dir="rtl">النتيجة النهائية (الكسر غير الحقيقي):</span> \\quad \\frac{${improperNum}}{${den}}`;

        return { solution: solution, explanation: explanation };
    }


    // --- 5. معالج زر الحل ---
    solveButton.addEventListener('click', () => {
        solveButton.textContent = 'جاري الحل... ⏳';
        solveButton.disabled = true;
        
        solutionResult.innerHTML = `<p>جاري المعالجة...</p>`;
        explanationResult.innerHTML = `<p>جاري إنشاء الشرح الأنيق...</p>`;

        let result = { solution: '', explanation: '' };
        const selectedType = equationType.value;

        if (selectedType === 'logarithm') {
            const base = parseFloat(document.getElementById('base').value);
            const resultValue = parseFloat(document.getElementById('result').value);
            result = solveLogarithm(base, resultValue);
        } else if (selectedType === 'trigonometry') {
            const func = document.getElementById('trig-function').value;
            const angle = parseFloat(document.getElementById('angle').value);
            result = solveTrigonometry(func, angle);
        } else if (selectedType === 'fraction') {
            const whole = parseFloat(document.getElementById('whole-number').value) || 0;
            const num = parseFloat(document.getElementById('numerator').value);
            const den = parseFloat(document.getElementById('denominator').value);
            result = solveFraction(whole, num, den);
        } else if (selectedType === 'root') {
            result = { 
                solution: '\\text{لا يوجد حل حتى الآن.}', 
                explanation: '<span dir="rtl">الرجاء اختيار نوع آخر. نعتذر، سيتم إضافته قريباً!</span>' 
            };
        }
        
        // --- عرض النتائج وتفعيل MathJax ---
        
        // نستخدم وسم HTML <div dir="rtl"> للحفاظ على اتجاه النص العربي 
        solutionResult.innerHTML = `<div dir="rtl">$$\\text{الحل هو: } ${result.solution}$$</div>`;
        explanationResult.innerHTML = `<div dir="rtl">$$\\text{الشرح المفصل: } ${result.explanation}$$</div>`;
        
        // إعادة معالجة صيغ LaTeX بواسطة MathJax
        MathJax.typesetPromise([solutionResult, explanationResult]).then(() => {
            solveButton.textContent = 'حل المعادلة مع الشرح 📝';
            solveButton.disabled = false;
        });
    });
});