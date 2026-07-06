# Simple things we all forget in Python

For most of my developer life, I have used JavaScript. Though the language isn't perfect,  I have still grown accustomed to the syntax and perks which the language displays. This makes integrating into languages like Python a bit weird because some things are excessively difficult in Python that are quite seamless to me in JavaScript (no, its not just the indentations and lack of curly braces). Anyway, I have decided to collate all of these simple tasks here so that I can reference them later.

In this article, I am going to cover:

- Virtual Environments

- Creating a Package

---

## Virtual Environments in Python

A **virtual environment** (or **venv**) in Python is like a **sandbox** for your projects. It allows you to install specific versions of libraries (dependencies) for each project without affecting other projects or your global Python installation.

### Why Use a Virtual Environment?

* **Isolation**: Each project can have its own dependencies (specific libraries, specific versions), and they won’t interfere with each other.
* **Cleaner Setup**: You can avoid messing with global installations, which could mess up system-wide libraries or other projects.
* **Reproducibility**: Other people (or you in the future) can recreate the exact same environment using a special file (`requirements.txt`) that lists all dependencies.

#### Steps to Set Up a Virtual Environment in Python

##### 1. **Create a Virtual Environment**

* **Navigate to your project folder**: Open your terminal (or command prompt) and go to the directory where you want to create your project.

```bash
cd path/to/your/project
```

* **Create the virtual environment**:
  Use this command to create a virtual environment. It’ll create a folder named `venv` (or another name if you choose).

```bash
python -m venv venv
```

This will create a folder called `venv` in your project directory. Inside it will be a fresh copy of Python and its own isolated environment.

##### 2. **Activate the Virtual Environment**

* **On Windows**:

```bash
venv\Scripts\activate
```

* **On macOS/Linux**:

```bash
source venv/bin/activate
```

Once activated, your terminal should show the name of your virtual environment (like `(venv)` at the beginning of the line). This means you're now inside the isolated environment.

#### 3. **Install Dependencies (Libraries)**

Now that your virtual environment is active, you can install any Python packages you need for the project using `pip`.

For example, to install requests (a popular library for making HTTP requests), you would run:

```bash
pip install requests
```

If you want to install multiple packages at once, you can create a **`requirements.txt`** file, which lists all the libraries your project needs. For example, a `requirements.txt` could look like:

```
requests==2.25.1
flask==1.1.2
numpy==1.19.5
```

You can install everything in the `requirements.txt` file with this command:

```bash
pip install -r requirements.txt
```

Or you can store all the dependencies you have installed in a `requirements.txt` file using this command: 

```bash
pip freeze > requirements.txt
```

##### 4. **Deactivate the Virtual Environment**

Once you’re done working, you can deactivate the virtual environment:

```bash
deactivate
```

This will return you to the global Python environment.

### The `venv` Folder Structure

When you create a virtual environment with `python -m venv venv`, it creates a directory structure like this:

```
venv/
│
├── bin/ (or Scripts/ on Windows)
│   ├── activate  # The script that activates the venv (useful in the terminal)
│   ├── python    # The python executable for the virtual environment
│   └── pip       # The pip executable (used to install packages)
│
├── lib/
│   └── pythonX.X/   # This folder contains all the installed packages for this venv
│       └── site-packages/  # Where Python packages go when installed (like requests)
│
├── include/  # Header files for building C extensions (you usually won’t need this)
│
└── pyvenv.cfg  # A configuration file that stores settings about the virtual environment
```

#### Explanation of Key Parts:

* **bin/Scripts**: This folder contains the scripts to activate the virtual environment, as well as the specific Python and `pip` executables for this environment.
* **lib**: Where the installed libraries go.
* **include**: Not often used by most users; it’s for low-level stuff like building extensions.
* **pyvenv.cfg**: This is a small configuration file that tracks the version of Python being used, so the virtual environment knows which Python interpreter to use.

---

## Packages in Python

A Python package is a way to organize related Python code into a structured, reusable unit.

- A module = a single `.py` file

- A package = a folder that contains **multiple modules** (and possibly sub-packages)

Think of it like this:

- **Module** → one tool

- **Package** → a toolbox

Packages help you:

- Keep large projects organized

- Avoid name conflicts

- Reuse code across projects

- Distribute your code to others (via `pip`)

### Basic Package Structure

At its simplest, a Python package looks like this:

```
my_package/
│
├── __init__.py
├── math_utils.py
├── string_utils.py
```

Here:

- `my_package` is the package

- `math_utils.py` and `string_utils.py` are **modules**

- `__init__.py` tells Python:  “This folder is a package”

### How Python Finds Packages

Python looks for packages in places listed in `sys.path`, including:

- The current working directory

- Installed site-packages (from `pip`)

- Standard library locations

So if your project looks like this:

```
project/
│
├── main.py
└── my_package/
    ├── __init__.py
    └── helpers.py
```

You can do this in `main.py`:

```python
from my_package import helpers
```

Because `my_package` is in the same directory as `main.py`.

### Setting Up a Package (Step by Step)

#### 1. Create the Package Folder

```bash
mkdir my_package
```

#### 2. Add `__init__.py`

```bash
touch my_package/__init__.py
```

Even an **empty** `__init__.py` is valid.

Why this matters:

- It marks the directory as a package

- It allows imports like `import my_package`

>  Note: Since Python 3.3, implicit namespace packages exist, but **you should still use `__init__.py`** for clarity and control.

#### 3. Add Modules

Example:

```python
# my_package/math_utils.py
def add(a, b):
    return a + b
```

```python
# my_package/string_utils.py
def shout(text):
    return text.upper()
```

#### 4. Import and Use the Package

```python
from my_package.math_utils import add
from my_package.string_utils import shout

print(add(2, 3))
print(shout("hello"))
```

---

### What Is `__init__.py` ?

`__init__.py` runs **when the package is imported**.

```python
import my_package
```

Python:

1. Finds the folder

2. Executes `my_package/__init__.py`

3. Makes the package available

#### Common Uses of `__init__.py`

##### 1. Marking a Directory as a Package

The most basic use:

```python
# __init__.py
```

Empty, but essential.

##### 2. Exposing a Clean API

Instead of this:

```python
from my_package.math_utils import add
```

You can expose `add` directly:

```python
# my_package/__init__.py
from .math_utils import add
```

Now users can do:

```python
from my_package import add
```

Cleaner and more user-friendly.

##### 3. Controlling What Gets Imported (`__all__`)

```python
# my_package/__init__.py
__all__ = ["add"]
```

Now:

```python
from my_package import *
```

Only imports what’s listed in `__all__`.

---

##### 4. Package Initialization Logic

You *can* run setup code:

```python
# __init__.py
print("my_package loaded!")
```

Best practice:

- Keep this **light**

- Avoid heavy computation or side effects

### Subpackages (Nested Packages)

You can nest packages:

```
my_package/
│
├── __init__.py
├── utils/
│   ├── __init__.py
│   └── helpers.py
└── core/
    ├── __init__.py
    └── engine.py
```

Importing:

```python
from my_package.utils.helpers import some_function
```

Or expose things upward via `__init__.py`.

---

### Relative vs Absolute Imports (Inside Packages)

#### Absolute Import (recommended)

```python
from my_package.utils.helpers import helper_func
```

#### Relative Import (inside packages only)

```python
from .helpers import helper_func
```

- `.` = current package

- `..` = parent package

Use relative imports **inside packages**, not in top-level scripts.

---

### Turning Your Package into an Installable Package

To make your package installable with `pip`, you add:

```
my_package/
│
├── my_package/
│   ├── __init__.py
│   └── math_utils.py
│
├── pyproject.toml
└── README.md
```

Example `pyproject.toml` (modern standard):

```toml
[project]
name = "my-package"
version = "0.1.0"
description = "A simple example package"
```

Install locally:

```bash
pip install -e .
```

Now you can import it anywhere:

```python
import my_package
```
