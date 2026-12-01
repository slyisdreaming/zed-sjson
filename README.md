# SJSON for Zed

[Bitsquid Simplified JSON (SJSON)](https://bitsquid.blogspot.com/2009/10/simplified-json-notation.html) language support for the [Zed](https://zed.dev) editor.

## Features

* **Syntax highlighting** (unquoted and quoted keys, `=` and `:` separators, numbers, booleans, `null`).
* **Multiline strings** (`""" ... """`).
* **Comments** (`//` and `/* */`) with toggle comment support (`Ctrl+/` or `Cmd+/`).
* **Smart indentation** on `Enter` inside `{}` objects and `[]` arrays.
* **Code folding** for objects, arrays, multiline strings, and block comments.
* **Outline / Symbol navigation** (`Ctrl+Shift+O` or `Cmd+Shift+O`).

## Installation

### As a Dev Extension

1. Clone this repository:
   ```bash
   git clone https://github.com/slyisdreaming/zed-sjson
   ```
2. Open Zed and open the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`).
3. Run **`zed: install dev extension`**.
4. Select the cloned `zed-sjson` directory.

## Syntax Example

```json5
// Application configuration
main_shader = "shaders/main.slang"

window = {
    title = "My Odin Game"
    width = 1280
    height = 720
    fullscreen = false
}

tags = [
    "gamedev"
    "odin"
    "sjson"
]
```

## JSON5 vs SJSON

SJSON removes visual noise like root braces, colons, and mandatory commas, making configuration files cleaner and easier to edit by hand.

### JSON5

```json5
{
  devices: {
    gamepad: {
      left_stick_deadzone: 0.15,
      right_stick_deadzone: 0.15
    }
  },
  actions: {
    Move: {
      type: "Float2",
      normalize: true,
      bindings: [
        { device: "Keyboard", key: "W", axis: "Y", scale: 1.0 },
        { device: "Keyboard", key: "A", axis: "X", scale: -1.0 },
        { device: "Keyboard", key: "S", axis: "Y", scale: -1.0 },
        { device: "Keyboard", key: "D", axis: "X", scale: 1.0 },
      ]
    },
    PauseGame: {
      type: "Bool",
      bindings: [
        { device: "Keyboard", key: "P", trigger: "Press" }
      ]
    }
  }
}
```

### SJSON

```json5
devices = {
  gamepad = {
    left_stick_deadzone = 0.15
    right_stick_deadzone = 0.15
  }
}

actions = {
  Move = {
    type = "Float2"
    normalize = true
    bindings = [
      { device = "Keyboard" key = "W" axis = "Y" scale = 1.0 }
      { device = "Keyboard" key = "A" axis = "X" scale = -1.0 }
      { device = "Keyboard" key = "S" axis = "Y" scale = -1.0 }
      { device = "Keyboard" key = "D" axis = "X" scale = 1.0 }
    ]
  }

  PauseGame = {
    type = "Bool"
    bindings = [
      { device = "Keyboard" key = "P" trigger = "Press" }
    ]
  }
}
```

### Key Differences

| Feature | JSON5 | SJSON |
| :--- | :--- | :--- |
| **Root braces `{}`** | Required | Optional |
| **Key-value separator** | `:` | `=` or `:` |
| **Commas** | Required between elements | Optional |
| **Unquoted keys** | Supported | Supported |
| **Comments** | `//` and `/* */` | `//` and `/* */` |

## Usage in Odin

The [Odin](https://odin-lang.org) standard library (`core:encoding/json`) supports both **JSON5** and **SJSON** out of the box. Pass `.JSON5` or `.SJSON` as the specification argument to `json.unmarshal` or `json.parse`.

```odin
package main

import "core:encoding/json"
import "core:fmt"
import "core:os"

Config :: struct {
  devices: struct {
    gamepad: struct {
      left_stick_deadzone:  f32,
      right_stick_deadzone: f32,
    },
  },
  actions: map[string]Action,
}

Action :: struct {
  type:      string,
  normalize: bool,
  bindings:  []Binding,
}

Binding :: struct {
  device:  string,
  key:     string,
  axis:    string,
  trigger: string,
  scale:   f32,
}

main :: proc() {
  sjson_data, read_err := os.read_entire_file("config/input.sjson", context.allocator)
  if read_err != nil {
    fmt.eprintln("Failed to read input.sjson:", read_err)
    return
  }
  defer delete(sjson_data, context.allocator)

  cfg: Config
  if err := json.unmarshal(sjson_data, &cfg, .SJSON); err != nil {
    fmt.eprintln("SJSON parse error:", err)
    return
  }

  fmt.println("Left Stick Deadzone:", cfg.devices.gamepad.left_stick_deadzone)
  fmt.println("Right Stick Deadzone:", cfg.devices.gamepad.right_stick_deadzone)

  for action_name, &action in cfg.actions {
    for &binding in action.bindings {
      fmt.printfln("%q = %#v", action_name, binding)
    }
  }
}
```

## Building from Source

If you modify `grammar.js`, you need to regenerate the Tree-sitter C parser before reloading the extension in Zed:

1. Install Tree-sitter:
    ```bash
    sudo pacman -S tree-sitter-cli
    ```
2. Navigate to the grammar directory and generate the parser (requires [Node.js](https://nodejs.org)):
    ```bash
    cd grammars/sjson
    tree-sitter generate
    ```
3. Commit the updated `src/` files and copy the new commit hash:
    ```bash
    git add .
    git commit -m "Update SJSON grammar"
    git rev-parse HEAD
    ```
4. Update the `rev` field in `extension.toml` with the new commit hash.
5. In Zed, run **`zed: reload extensions`** from the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`).

## License

MIT
