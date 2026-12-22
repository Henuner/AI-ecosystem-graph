---
size_categories:
- 1M<n<10M
configs:
- config_name: main
  description: Task-specific processed data, ready for SFT
  data_files:
  - split: grounding
    path: processed_data/grounding_resize/training_data.json
  - split: screen_parsing
    path: processed_data/screen_parsing_train_resize/training_data.json
  - split: action_prediction
    path: processed_data/action_prediction_train_resize/training_data.json
  - split: action_prediction_a11y
    path: processed_data/action_prediction_train_resize_a11y/training_data.json
task_categories:
- image-text-to-text
license: mit
---

# GUI-360°: A Comprehensive Dataset And Benchmark For Computer-Using Agents

[Paper](https://huggingface.co/papers/2511.04307) | [Code](https://github.com/2020-qqtcg/GUI-360)

**GUI-360°** is a large-scale, comprehensive dataset and benchmark suite designed to advance **Computer-Using Agents (CUAs)**. 

### 🎯 Key Features

- 🔢 **1.2M+ executed action steps** across thousands of trajectories
- 💼 Popular **Windows office applications** (Word, Excel, PowerPoint)
- 📸 **Full-resolution screenshots** with accessibility metadata
- 🎨 **Multi-modal trajectories** with reasoning traces
- ✅ Both **successful** and **failed** action trajectories
- 🔄 **Hybrid GUI+API action space** for modern agent designs


## 🏗️ Collection Pipeline

<p align="center">
  <img src="asset/pipline.png" width="90%">
</p>

The GUI-360° dataset collection is organized into **3 major stages**:

### 📥 Stage 1: Query Acquisition
- 🌐 Sources **real-world queries** from various domains
- 🏭 Constructs **environment templates** for reproducible scenarios
- 🎯 **Instantiates and filters** queries into concrete, executable tasks

### 🤖 Stage 2: Automatic Trajectory Collection
- 🔄 A specialized agent **automatically executes** the tasks
- 📸 Records **complete trajectories** with:
  - Screenshots at each step
  - Agent's reasoning and thoughts
  - Actions performed

### ✅ Stage 3: Evaluation and Post-processing
Quality assurance through three processes:
- 🔍 **Trajectory Validation** - ensures execution correctness
- 🧹 **Data Sanitization** - removes sensitive or invalid data
- 📦 **Data Structuring** - organizes into standardized format

## 📈 Statistics & Comparison

### 🆚 Comparison with Existing Datasets

<p align="center">
  <img src="asset/compare.png" width="90%">
</p>

Compared to other datasets, our dataset provides richer content, supports a wider variety of task types, and covers GUI and API actions, complete reasoning trajectories, and includes both success and failure cases.

### 📊 Dataset Statistics

Key statistics for **GUI-360°-Train** and **GUI-360°-Bench** datasets (successful trajectories only):

<div align="center">

| 📊 Metric | 🎓 GUI-360°-Train | 🧪 GUI-360°-Bench |
|:----------|------------------:|------------------:|
| **Total Trajectories** | 13,750 | 3,439 |
| **Total Steps** | 105,368 | 26,284 |
| **Steps for Grounding Tasks** | 79,487 | 19,780 |
| **Steps for Screen Parsing** | 105,368 | 26,284 |
| **Steps for Action Prediction** | 105,368 | 26,284 |
| **Total Elements** | 17,668,694 | 4,324,617 |
| **Total Images** | 210,736 | 52,568 |
| **Average Elements per Image** | 167.69 | 164.53 |
| **GUI Action Rate (%)** | 81.0 | 81.0 |
| **API Action Rate (%)** | 19.0 | 19.0 |

</div>

### 📂 Category Distribution

<p align="center">
  <img src="asset/category_distribution.png" width="50%">
</p>

Our dataset includes Word (41.0%), Excel (31.6%), and PowerPoint (27.4%), covering a variety of common operations within them.

## 🎯 Task Types

GUI-360° supports **three canonical tasks** derived from the raw dataset:

<p align="center">
  <img src="asset/tasks.png" width="90%">
</p>

<div align="center">

| 🎯 Task | 📥 Input | 📤 Output |
|:--------|:---------|:----------|
| **🎯 GUI Grounding** | • Application screenshot<br>• Agent's thought at current step | Operation coordinates of target element<br>(obtained via accessibility APIs) |
| **🖼️ Screen Parsing** | • Application screenshot | List of all actionable controls with:<br>`{"name": "Open Menu", "bbox": [12,34,56,78]}` |
| **🤖 Action Prediction** | • User query<br>• Application screenshot<br>• Accessibility info (optional) | Action call with optional metadata:<br>• Agent's thought<br>• Execution plan |

</div>

### 💡 Task Descriptions

1. **🎯 GUI Grounding**: Locate and identify specific UI elements on the screen based on the agent's reasoning
2. **🖼️ Screen Parsing**: Extract and catalog all interactive controls visible in the current application state  
3. **🤖 Action Prediction**: Determine the next action to execute based on the user's goal and current screen context

## 📁 Data Organization

The GUI-360° dataset is organized into a clear, hierarchical structure:

### 📂 Directory Overview

```
GUI-360°/
├── 📦 train/          # Training set (successful trajectories)
├── 🧪 test/           # Test set (successful trajectories)  
├── ❌ fail/           # Failed trajectories (for analysis)
├── ⚙️ processed_data/ # Task-specific processed data (SFT-ready)
└── 📄 template/       # Office application templates
```

### 🗂️ Main Directories

#### 1️⃣ **Raw Data Directories** (`train`, `test`, `fail`)
Complete raw trajectories with:
- ✅ Full execution traces
- 📸 High-resolution screenshots
- 🔍 Accessibility metadata
- 📝 Step-by-step annotations

#### 2️⃣ **Processed Data Directory** (`processed_data`)
Task-specific data preprocessed for **Qwen-2.5-VL-7B**, ready for supervised fine-tuning:

| 📁 Subdirectory | 🎯 Task | 📋 Description |
|:----------------|:--------|:---------------|
| `action_prediction_train_resize` | Action Prediction | Predict actions from screenshots |
| `action_prediction_train_resize_a11y` | Action Prediction + A11y | Predict actions with accessibility info |
| `grounding_resize` | GUI Grounding | Locate specified elements on screen |
| `screen_parsing_train_resize` | Screen Parsing | Extract all interactive elements |

#### 3️⃣ **Template Directory** (`template`)
Application templates for:
- 📘 Microsoft Word
- 📗 Microsoft Excel  
- 📙 Microsoft PowerPoint

## 📝 Data Structure

### 🔍 Raw Data Schema

Each data entry follows a comprehensive JSON structure:

```json
{
  // 🆔 Execution Metadata
  "execution_id": "string",              // Unique identifier: {app}_{tag}_{id}
  "app_domain": "string",                // Application: excel/word/ppt
  "request": "string",                   // Natural language user request
  "template": "string",                  // Template file used
  "step_id": "number",                   // Current step number
  "total_steps": "number",               // Total steps in trajectory
  
  // ✅ Evaluation Results
  "evaluation": {
    "reason": "string",                  // Evaluation rationale
    "evidence": "string",                // Supporting evidence
    "sub_scores": {},                    // Individual component scores
    "complete": "yes/no"                 // Task completion status
  },
  
  // 📸 Step Details
  "step": {
    // Screenshots
    "screenshot_clean": "string",        // Clean application view
    "screenshot_annotated": "string",    // Annotated with elements
    
    // UI Information
    "ui_tree": {},                       // Complete UI hierarchy
    "control_infos": {
      "application_windows_info": {},    // Window metadata
      "uia_controls_info": []            // Accessibility controls
    },
    
    // Agent Reasoning
    "subtask": "string",                 // Current subtask description
    "observation": "string",             // Agent's observation
    "thought": "string",                 // Agent's reasoning
    
    // 🎯 Action Taken
    "action": {
      "action_type": "GUI/API",          // Action category
      "control_text": "string",          // UI element text
      "control_label": "string",         // UI element label
      "function": "string",              // Function name (e.g., click)
      "args": {},                        // Function arguments
      "rectangle": {},                   // Element bounding box
      "coordinate_x": "number",          // Action X coordinate
      "coordinate_y": "number",          // Action Y coordinate
    },
    
    // 🚦 Status & Tags
    "status": "CONTINUE/FINISH/OVERALL_FINISH",  // Execution state
    "tags": []                           // Task types: [grounding, action_prediction, screen_parsing]
  }
}
```

### 📂 Detailed Directory Structure

#### 🗂️ Raw Data (`train`/`test`/`fail`)

```
📁 train (test/fail)/
├── 📊 data/                            # JSONL trajectory files
│   ├── 📗 excel/
│   │   ├── 🏠 in_app/success/         # In-app Excel tasks
│   │   ├── 🔍 search/success/         # Search-based tasks
│   │   └── 🌐 online/success/         # Online resource tasks
│   ├── 📘 word/
│   │   ├── 🏠 in_app/success/
│   │   ├── 🔍 search/success/
│   │   ├── 🌐 online/success/
│   │   └── 📚 wikihow/success/        # WikiHow-based tasks
│   └── 📙 ppt/
│       ├── 🏠 in_app/success/
│       ├── 🔍 search/success/
│       └── 🌐 online/success/
└── 🖼️ image/                          # Screenshot storage
    ├── 📗 excel/
    │   ├── in_app/success/
    │   ├── search/success/
    │   └── online/success/
    ├── 📘 word/
    │   ├── in_app/success/
    │   ├── search/success/
    │   ├── online/success/
    │   └── wikihow/success/
    └── 📙 ppt/
        ├── in_app/success/
        ├── search/success/
        └── online/success/
```

#### ⚙️ Processed Data

```
📁 processed_data/
├── 🤖 action_prediction_train_resize/         # Action prediction (screenshot only)
├── 🤖 action_prediction_train_resize_a11y/    # Action prediction + accessibility
├── 🎯 grounding_resize/                       # GUI element grounding
└── 🖼️ screen_parsing_train_resize/           # Screen element parsing
```

## 🔗 Resources

### 🛠️ Processing & Evaluation Tools

Comprehensive tools for processing the raw dataset and evaluating model performance:

[![GitHub](https://img.shields.io/badge/GUI--360-Tools-black?logo=github)](https://github.com/2020-qqtcg/GUI-360)

```
https://github.com/2020-qqtcg/GUI-360
```

### 🔬 Data Collection Framework

The UFO framework used to collect and create the dataset:

[![GitHub](https://img.shields.io/badge/Microsoft-UFO-blue?logo=github)](https://github.com/microsoft/UFO/tree/main)

```
https://github.com/microsoft/UFO/tree/main
```

<!-- 

## 📄 Citation

If you find GUI-360° helpful for your research, please consider citing:

```bibtex
@article{gui360-2025,
  title={GUI-360°: A Comprehensive Dataset And Benchmark For Computer-Using Agents},
  author={Your Authors},
  journal={International Conference on Learning Representations (ICLR)},
  year={2025}
}
``` -->

## 📧 Contact

For questions, issues, or collaboration opportunities:

- 🐛 **Issues**: [GitHub Issues](https://github.com/2020-qqtcg/GUI-360/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/2020-qqtcg/GUI-360/discussions)

## 📜 License

This dataset is released under the [MIT License](LICENSE).

<div align="center">

**⭐ Star us on GitHub if you find this project helpful! ⭐**

[🔝 Back to Top](#-gui-360)

</div>