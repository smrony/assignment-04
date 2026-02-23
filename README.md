### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

    getElementById - will selects one element using ID.
    getElementsByClassName -  will selects multiple element using class name.
    querySelector - will selects first matching CSS selector.
    querySelectorAll - will selects all matchng selector or elements.

### 2. How do you create and insert a new element into the DOM?

    const newElement = document.createElement("div");
    newElement.innterText = "New Text";
    document.body.appendChild(newElement);

### 3. What is Event Bubbling? And how does it work?

    Event bubbling means when we click on a child element, the event first runs on that element, then up to the parent and grandparent accordingly.

### 4. What is Event Delegation in JavaScript? Why is it useful?

    Event delegation is adding event listener to parent element instead of all child elements.

    Why usefull:
        Better performance
        Works for dynamically added elements

### 5. What is the difference between preventDefault() and stopPropagation() methods?

    preventDefauld() stops default browser behavior.
    stopPropagation() stop event from bubbling to parent.
