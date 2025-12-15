// PSCAD术语数据（从CSV文件转换而来）
const cardData = [
    {"front":"工作区 - 项目管理、元件放置的核心环境","back":"Workspace - The core working environment for project management and component placement","label":"基础操作"},
    {"front":"项目 - 仿真任务组织、保存与加载的单位","back":"Project - A complete simulation task saved as .pscx file","label":"基础操作"},
    {"front":"仿真组 - 同一工作区中管理多个仿真配置","back":"Simulation Set - Allows managing multiple simulation configurations in one workspace","label":"基础操作"},
    {"front":"主元件库 - 标准元件选择与调用","back":"Master Library - Contains standard component models, saved as .pslx","label":"基础操作"},
    {"front":"用户库 - 自定义元件存储","back":"User Library - Stores user-defined components, saved as .psdx","label":"基础操作"},
    {"front":"画布 - 电路图绘制区域","back":"Canvas - The area for drawing circuit diagrams","label":"基础操作"},
    {"front":"功能区 - 软件功能图形化入口","back":"Ribbon - Graphical interface with File, Edit, Simulation menus","label":"基础操作"},
    {"front":"快速访问工具栏 - 常用功能快捷操作","back":"Quick Access Toolbar - Provides quick access to frequent operations","label":"基础操作"},
    {"front":"编译/构建 - 模型检查与代码生成","back":"Compile/Build - Checks circuit integrity and generates executable","label":"基础操作"},
    {"front":"运行仿真 - 启动仿真计算过程","back":"Run Simulation - Starts the simulation calculation","label":"基础操作"},
    {"front":"暂停仿真 - 仿真过程中实时调整","back":"Pause Simulation - Temporarily stops simulation for adjustments","label":"基础操作"},
    {"front":"停止仿真 - 终止仿真并保存结果","back":"Stop Simulation - Terminates simulation and saves results","label":"基础操作"},
    {"front":"单步仿真 - 调试复杂模型","back":"Step Simulation - Executes simulation step by step for debugging","label":"基础操作"},
    {"front":"清除临时文件 - 释放系统资源","back":"Clean - Deletes temporary files to free system resources","label":"基础操作"},
    {"front":"打印预览 - 查看电路模型的打印效果","back":"Print Preview - Shows how the circuit will look when printed","label":"基础操作"},
    {"front":"电阻器 - 最基本的无源元件","back":"Resistor - Basic passive component for building circuits","label":"模型元件"},
    {"front":"电感器 - 最基本的无源元件","back":"Inductor - Basic passive component for storing energy in magnetic field","label":"模型元件"},
    {"front":"电容器 - 最基本的无源元件","back":"Capacitor - Basic passive component for storing energy in electric field","label":"模型元件"},
    {"front":"变压器 - 单相/三相、双绕组/三绕组","back":"Transformer - Available as 1-Phase/3-Phase, 2-Winding/3-Winding","label":"模型元件"},
    {"front":"火花间隙 - 模拟非线性电路特性","back":"Spark Gap - Special passive component for simulating nonlinear characteristics","label":"模型元件"},
    {"front":"饱和电抗器 - 模拟非线性电路特性","back":"Saturable Reactor - Special passive component with saturable core","label":"模型元件"},
    {"front":"金属氧化物避雷器 - 保护电路免受过电压冲击","back":"Metal Oxide Surge Arrestor (MOA) - Protects circuit from overvoltage","label":"模型元件"},
    {"front":"频率相关等效网络 - 模拟频率变化对元件特性的影响","back":"Frequency-Dependent Network Equivalent (FDNE) - Models frequency-dependent characteristics","label":"模型元件"},
    {"front":"输电线路 - 重要的分布式参数元件","back":"Transmission Lines - Distributed parameter components, support Phase/Modal Domain modeling","label":"模型元件"},
    {"front":"电缆 - 电力系统中的重要元件","back":"Cables - Important components in power systems","label":"模型元件"},
    {"front":"线路常数程序 - 计算输电线路的电气参数","back":"Line Constants Program (LCP) - Calculates electrical parameters of transmission lines","label":"模型元件"},
    {"front":"多导体系统 - 模拟包含多根导线的复杂线路结构","back":"Multi-Conductor System - Models complex line structures with multiple conductors","label":"模型元件"},
    {"front":"二极管 - 常见电力电子开关器件","back":"Diode - Common power electronic switching device","label":"模型元件"},
    {"front":"晶闸管 - 常见电力电子开关器件","back":"Thyristor - Silicon-controlled rectifier (SCR)","label":"模型元件"},
    {"front":"门控晶闸管 - 常见电力电子开关器件","back":"Gate Turn-Off Thyristor (GTO) - Can be turned off by gate signal","label":"模型元件"},
    {"front":"绝缘栅双极型晶体管 - 常见电力电子开关器件","back":"Insulated Gate Bipolar Transistor (IGBT) - High-efficiency switching device","label":"模型元件"},
    {"front":"静态同步补偿器 - 灵活交流输电系统关键元件","back":"Static Synchronous Compensator (STATCOM) - FACTS device for reactive power compensation","label":"模型元件"},
    {"front":"静止无功补偿器 - 灵活交流输电系统关键元件","back":"Static Var Compensator (SVC) - FACTS device for voltage support","label":"模型元件"},
    {"front":"风力源 - 新能源发电系统建模基础","back":"Wind Source - Models wind power generation output characteristics","label":"模型元件"},
    {"front":"光伏电源 - 新能源发电系统建模基础","back":"Photovoltaic Source - Models solar power generation","label":"模型元件"},
    {"front":"电池 - 新能源发电系统建模基础","back":"Battery - Energy storage component","label":"模型元件"},
    {"front":"最大功率点追踪 - 优化风力或光伏系统的功率输出","back":"Maximum Power Point Tracker (MPPT) - Optimizes power output of renewable systems","label":"模型元件"},
    {"front":"直流侧电压 - 逆变器控制的关键参数","back":"DC Link Voltage - Key parameter in inverter control","label":"模型元件"},
    {"front":"调制比 - 逆变器控制的关键参数","back":"Modulation Ratio - Key parameter in PWM control","label":"模型元件"},
    {"front":"帕克变换 - 坐标变换的重要工具，","back":"Park Transform - Coordinate transformation for simplifying motor control algorithms","label":"模型元件"},
    {"front":"克尔克变换 - 坐标变换的重要工具，","back":"Clarke Transform - Coordinate transformation from three-phase to two-phase","label":"模型元件"},
    {"front":"级联H桥转换器 - 多电平逆变器的典型结构，","back":"Cascaded H-Bridge Converters - Typical structure for multilevel inverters","label":"模型元件"},
    {"front":"开关 - 保护电路的基本元件，","back":"Switch - Basic component for circuit protection","label":"模型元件"},
    {"front":"断路器 - 保护电路的基本元件，","back":"Breaker - Circuit breaker for interrupting fault currents","label":"模型元件"},
    {"front":"继电器 - 电力系统保护的核心设备，","back":"Relay - Core protection device including overcurrent, distance, differential protection","label":"模型元件"},
    {"front":"过流保护 - 继电器保护类型，","back":"Overcurrent Protection - Relay protection type","label":"模型元件"},
    {"front":"距离保护 - 继电器保护类型，","back":"Distance Protection - Relay protection type","label":"模型元件"},
    {"front":"差动保护 - 继电器保护类型，","back":"Differential Protection - Relay protection type","label":"模型元件"},
    {"front":"保护继电器配合 - 确保保护装置之间的选择性动作，","back":"Relay Coordination - Ensures selective operation between protection devices","label":"模型元件"},
    {"front":"变压器饱和 - 模拟变压器铁芯的非线性特性，","back":"Transformer Saturation - Models nonlinear characteristics of transformer core","label":"模型元件"},
    {"front":"绝缘配合 - 协调设备的绝缘水平，","back":"Insulation Coordination - Coordinates insulation levels of equipment","label":"模型元件"},
    {"front":"冲击试验 - 模拟雷击等瞬态过电压，","back":"Impulse Testing - Simulates transient overvoltages like lightning","label":"模型元件"},
    {"front":"次同步谐振 - 低频振荡现象，","back":"Subsynchronous Resonance (SSR) - Low-frequency oscillations in AC/DC systems","label":"模型元件"},
    {"front":"仿真时间 - 设置仿真的起始和结束时间，","back":"Simulation Time - Defines start and end time of simulation","label":"仿真分析"},
    {"front":"时间步长 - 控制仿真的计算精度，","back":"Time Step - Controls simulation accuracy, smaller step = higher accuracy","label":"仿真分析"},
    {"front":"容差 - 定义数值解算器的精度要求，","back":"Tolerance - Defines accuracy requirement for numerical solver","label":"仿真分析"},
    {"front":"保存间隔 - 确定仿真结果的保存频率，","back":"Save Interval - Determines frequency of saving simulation results","label":"仿真分析"},
    {"front":"实时控制参数 - 仿真过程中可动态调整的参数，","back":"Real-Time Control Parameters - Parameters adjustable during simulation (e.g., PID gains)","label":"仿真分析"},
    {"front":"控制面板 - 提供交互元素的界面，","back":"Control Panel - Provides interactive elements like sliders, switches, buttons","label":"仿真分析"},
    {"front":"故障位置 - 定义故障在输电线路中的具体位置，","back":"Fault Location - Defines specific location of fault on transmission line","label":"仿真分析"},
    {"front":"故障类型 - 包括1LG、3LG、2LG、LL等，","back":"Fault Type - Includes 1LG, 3LG, 2LG, LL fault types","label":"仿真分析"},
    {"front":"过渡电阻 - 模拟故障点的电阻特性，","back":"Transition Resistance - Simulates resistance characteristics at fault point","label":"仿真分析"},
    {"front":"谐波电流注入 - 注入特定次数的谐波电流，","back":"Harmonic Current Injection - Injects harmonic currents for harmonic studies","label":"仿真分析"},
    {"front":"单相故障 - 模拟单相接地故障，","back":"Single Phase Fault - Simulates single line to ground fault (1LG)","label":"仿真分析"},
    {"front":"三相故障 - 模拟三相短路故障，","back":"Three Phase Fault - Simulates three-phase fault (3LG)","label":"仿真分析"},
    {"front":"变压器分接头 - 调整变压器的电压比，","back":"Transformer Tap - Adjusts transformer voltage ratio","label":"仿真分析"},
    {"front":"变压器阻抗 - 定义变压器的等效阻抗，","back":"Transformer Impedance - Defines equivalent impedance including positive and zero sequence","label":"仿真分析"},
    {"front":"变压器变比 - 设置变压器的电压变换比，","back":"Transformer Ratio - Sets voltage transformation ratio","label":"仿真分析"},
    {"front":"变压器联结组 - 定义变压器的相位关系，","back":"Transformer Vector Group - Defines phase relationship (e.g., Yy0, Dyn11)","label":"仿真分析"},
    {"front":"输出通道 - 定义仿真结果的保存方式，","back":"Output Channel - Defines how results are saved (current, voltage, power)","label":"仿真分析"},
    {"front":"有效值 - 计算电流或电压的均方根值，","back":"Root Mean Square (RMS) - Calculates effective value of current or voltage","label":"仿真分析"},
    {"front":"有功功率 - 评估系统性能的关键指标，","back":"Active Power (P) - Real power flow in system","label":"仿真分析"},
    {"front":"无功功率 - 评估系统性能的关键指标，","back":"Reactive Power (Q) - Reactive power flow in system","label":"仿真分析"},
    {"front":"谐波畸变率 - 量化波形畸变程度，","back":"Harmonic Distortion - Quantifies waveform distortion for power quality assessment","label":"仿真分析"},
    {"front":"傅里叶分析 - 将时域信号转换为频域表示，","back":"Fourier Analysis - Transforms time-domain signals to frequency domain","label":"仿真分析"},
    {"front":"快速傅里叶变换 - 高效计算信号的频谱特性，","back":"Fast Fourier Transform (FFT) - Efficient algorithm for spectrum analysis","label":"仿真分析"},
    {"front":"时域仿真 - 基于微分方程求解器的仿真方法，","back":"Time Domain Simulation - Solves differential equations for electromagnetic transients","label":"仿真分析"},
    {"front":"频域分析 - 基于频率响应的分析方法，","back":"Frequency Domain Analysis - Based on frequency response for steady-state evaluation","label":"仿真分析"},
    {"front":"伯德图 - 显示系统的幅频和相频特性，","back":"Bode Plots - Show magnitude and phase frequency response","label":"仿真分析"},
    {"front":"奈奎斯特图 - 显示系统的复频域特性，","back":"Nyquist Diagram - Shows complex frequency domain characteristics","label":"仿真分析"},
    {"front":"阶跃响应 - 显示系统对阶跃输入的响应特性，","back":"Step Response - Shows system response to step input","label":"仿真分析"},
    {"front":"动态方程段 - 定义元件的动态特性，","back":"DSDYN (Dynamic Section) - Defines dynamic characteristics using differential equations","label":"自定义开发"},
    {"front":"输出计算段 - 定义元件输出量的计算方法，","back":"DSOUT (Output Section) - Defines calculation method for component outputs","label":"自定义开发"},
    {"front":"初始化段 - 定义元件初始状态的设置方法，","back":"DSINI (Initialization Section) - Defines initialization of component states","label":"自定义开发"},
    {"front":"监控段 - 定义元件运行时的监控逻辑，","back":"DSMON (Monitoring Section) - Defines monitoring logic during operation","label":"自定义开发"},
    {"front":"算法段 - 定义元件的控制算法，","back":"DSALG (Algorithm Section) - Defines control algorithms like PID","label":"自定义开发"},
    {"front":"STORF浮点数组 - 存储动态变量的历史值，","back":"STORF Array (Floating-point Storage) - Stores historical values of dynamic variables","label":"自定义开发"},
    {"front":"NSTORF索引 - 用于访问STORF数组中的元素，","back":"NSTORF (STORF Array Index) - Index for accessing STORF array elements","label":"自定义开发"},
    {"front":"受控电流源接口 - PSCAD提供的电气接口函数，","back":"CCIN (Controlled Current Source Interface) - Electrical interface function for custom components","label":"自定义开发"},
    {"front":"受控电压源接口 - PSCAD提供的电气接口函数，","back":"GGIN (Controlled Voltage Source Interface) - Electrical interface function for custom components","label":"自定义开发"},
    {"front":"Fortran代码段 - 包含用户编写的Fortran代码，","back":"Fortran Code Section - Contains user-written Fortran code for complex models","label":"自定义开发"},
    {"front":"C代码段 - 包含用户编写的C代码，","back":"C Code Section - Contains user-written C code for complex models","label":"自定义开发"},
    {"front":"用户自定义Fortran子程序 - 允许用户扩展PSCAD功能，","back":"User-Defined Fortran Subroutine - Allows extending PSCAD functionality","label":"自定义开发"},
    {"front":"内存溢出 - 编译或仿真过程中可能出现的错误，","back":"Memory Overflow - Error indicating insufficient memory for model","label":"自定义开发"},
    {"front":"解析错误 - 常见的编译错误，","back":"Parse Error - Common compilation error indicating syntax issues","label":"自定义开发"},
    {"front":"模块版本不匹配 - 常见的编译错误，","back":"Module Version Mismatch - Error when module versions are incompatible","label":"自定义开发"},
    {"front":"多核并行计算 - 利用多核处理器提升仿真速度，","back":"Multi-Core Parallel Computing - Uses multiple CPU cores to speed up simulation","label":"高级功能"},
    {"front":"输电线路并行求解 - 加速长距离输电线路的仿真计算，","back":"Parallel Solution for Transmission Lines - Accelerates simulation of long transmission lines","label":"高级功能"},
    {"front":"多EMTDC仿真 - 在同一工作区中运行多个独立的仿真，","back":"Multiple EMTDC Simulations - Runs multiple independent EMTDC simulations in same workspace","label":"高级功能"},
    {"front":"梯形积分法 - EMTDC的默认求解算法，","back":"Trapezoidal Integration - Default solution algorithm in EMTDC for voltage/current calculation","label":"高级功能"},
    {"front":"电气网络接口 - 允许将大型系统分割为多个子网，","back":"Electrical Network Interface (ENI) - Allows splitting large systems into sub-networks","label":"高级功能"},
    {"front":"子网络 - ENI中的独立仿真单元，","back":"Sub-Network - Independent simulation unit in ENI with own solver and parameters","label":"高级功能"},
    {"front":"多案例联合仿真 - 在同一工作区中管理多个仿真案例，","back":"Multi-Case Co-Simulation - Manages multiple simulation cases in same workspace","label":"高级功能"},
    {"front":"接口连接点 - 定义子网之间的电气连接点，","back":"Interface Connection Point - Defines electrical connection points between sub-networks","label":"高级功能"},
    {"front":"实时数据交换 - 允许不同案例之间实时交换数据，","back":"Real-Time Data Exchange Between Cases - Allows real-time data sharing between cases","label":"高级功能"},
    {"front":"根控制接口 - 允许主项目控制多个子项目，","back":"Root Control Interface (RCI) - Allows master project to control multiple sub-projects","label":"高级功能"},
    {"front":"批量启动 - 并行运行多个仿真案例，","back":"Volley Launch - Launches multiple simulation cases in parallel","label":"高级功能"},
    {"front":"参数扫描 - 系统地改变参数值并运行仿真，","back":"Parameter Scan - Systematically varies parameters and runs simulations","label":"高级功能"},
    {"front":"多实例组件 - 允许元件定义被多次实例化，","back":"Multiple Instance Module (MIM) - Allows component definition to be instantiated multiple times","label":"高级功能"},
    {"front":"组件黑箱化 - 将复杂子网封装为可复用的黑箱模块，","back":"Component Blackboxing - Encapsulates complex sub-networks as reusable black-box modules","label":"高级功能"},
    {"front":"层次化建模 - 构建多层次的系统模型，","back":"Hierarchical Modeling - Builds multi-level system models for better maintainability","label":"高级功能"},
    {"front":"实例独立参数 - 为每个实例配置不同的参数值，","back":"Instance-Specific Parameters - Different parameter values for each instance","label":"高级功能"},
    {"front":"最大功率点跟踪 - 优化风力或光伏系统的功率输出，","back":"Maximum Power Point Tracking (MPPT) - Optimizes power output of renewable systems","label":"专业领域"},
    {"front":"低电压穿越 - 电网电压跌落时仍保持并网运行，","back":"Low Voltage Ride-Through (LVRT) - Maintains grid connection during voltage dips","label":"专业领域"},
    {"front":"功率因数校正 - 改善新能源并网的电能质量，","back":"Power Factor Correction - Improves power quality of grid-connected renewables","label":"专业领域"},
    {"front":"并网同步 - 确保分布式电源与电网频率和相位同步，","back":"Grid Synchronization - Ensures frequency and phase synchronization with grid","label":"专业领域"},
    {"front":"换流站 - 将交流电转换为直流电或反之，","back":"Converter Station - Converts AC to DC (rectifier) or DC to AC (inverter)","label":"专业领域"},
    {"front":"触发角 - 控制换流器导通角的关键参数，","back":"Firing Angle - Key parameter controlling conduction angle of converters","label":"专业领域"},
    {"front":"电流裕度控制 - 防止换流器过载的控制策略，","back":"Current Margin Control - Prevents converter overload by setting current margin","label":"专业领域"},
    {"front":"电压源型换流器 - 基于电压源换流器的HVDC系统，","back":"Voltage Source Converter (VSC) - VSC-based HVDC system with better control","label":"专业领域"},
    {"front":"直流断路器 - 用于切断直流故障电流，","back":"DC Breaker - Interrupts DC fault currents to protect system","label":"专业领域"},
    {"front":"直流电压控制器 - HVDC系统的核心控制策略，","back":"DC Voltage Controller - Core control strategy in HVDC systems","label":"专业领域"},
    {"front":"直流电流控制器 - HVDC系统的核心控制策略，","back":"DC Current Controller - Core control strategy in HVDC systems","label":"专业领域"},
    {"front":"距离保护 - 通过测量阻抗判断故障位置，","back":"Distance Protection - Determines fault location by measuring impedance","label":"专业领域"},
    {"front":"方向过流保护 - 考虑电流方向的过流保护，","back":"Directional Overcurrent Protection - Overcurrent protection considering current direction","label":"专业领域"},
    {"front":"阻抗圆特性 - 距离保护的常用特性曲线，","back":"Impedance Circle Characteristic - Common characteristic curve for distance protection","label":"专业领域"},
    {"front":"四边形特性 - 改进的距离保护特性曲线，","back":"Quadrilateral Characteristic - Improved distance protection characteristic","label":"专业领域"},
    {"front":"方向元件 - 判断故障方向的关键组件，","back":"Directional Element - Key component for determining fault direction","label":"专业领域"},
    {"front":"阻抗测量 - 计算故障点阻抗的算法，","back":"Impedance Measurement - Algorithm for calculating fault point impedance","label":"专业领域"},
    {"front":"继电保护配合 - 确保保护装置之间的选择性动作，","back":"Relay Coordination - Ensures selective operation between protection devices","label":"专业领域"},
    {"front":"变压器保护 - 包括过负荷、温度、差动保护等，","back":"Transformer Protection - Includes overload, temperature, differential protection","label":"专业领域"},
    {"front":"母线保护 - 检测母线故障并快速隔离，","back":"Busbar Protection - Detects and isolates busbar faults quickly","label":"专业领域"},
    {"front":"自动重合闸 - 故障清除后重新闭合断路器，","back":"Auto Reclosing - Recloses breaker after fault clearance to improve reliability","label":"专业领域"}
];

// 全局变量
let currentCardIndex = 0;
let filteredCards = [...cardData];
let categories = [];
let speechSynthesis = null;

// DOM元素
const flashcard = document.getElementById('flashcard');
const cardFrontContent = document.getElementById('card-front-content');
const cardBackContent = document.getElementById('card-back-content');
const cardLabel = document.getElementById('card-label');
const cardCounter = document.getElementById('card-counter');
const categorySelect = document.getElementById('category-select');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const flipBtn = document.getElementById('flip-btn');
const speakBtn = document.getElementById('speak-btn');

// 初始化应用
function initApp() {
    // 提取所有分类
    categories = [...new Set(cardData.map(card => card.label))];
    
    // 填充分类选择器
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    });
    
    // 检测Web Speech API支持
    if ('speechSynthesis' in window) {
        speechSynthesis = window.speechSynthesis;
    } else {
        speakBtn.disabled = true;
        speakBtn.textContent = '浏览器不支持语音功能';
    }
    
    // 显示第一张卡片
    displayCard(currentCardIndex);
    
    // 添加事件监听
    addEventListeners();
}

// 添加事件监听
function addEventListeners() {
    // 卡片翻转
    flashcard.addEventListener('click', flipCard);
    flipBtn.addEventListener('click', flipCard);
    
    // 导航按钮
    prevBtn.addEventListener('click', showPreviousCard);
    nextBtn.addEventListener('click', showNextCard);
    
    // 随机打乱
    shuffleBtn.addEventListener('click', shuffleCards);
    
    // 语音朗读
    speakBtn.addEventListener('click', speakCardContent);
    
    // 分类筛选
    categorySelect.addEventListener('change', filterCards);
}

// 显示卡片
function displayCard(index) {
    // 重置卡片状态
    flashcard.classList.remove('flipped');
    
    // 获取当前卡片数据
    const currentCard = filteredCards[index];
    
    // 更新卡片内容
    cardFrontContent.textContent = currentCard.front;
    cardBackContent.textContent = currentCard.back;
    cardLabel.textContent = currentCard.label;
    
    // 更新进度
    cardCounter.textContent = `卡片 ${index + 1}/${filteredCards.length}`;
}

// 翻转卡片
function flipCard() {
    flashcard.classList.toggle('flipped');
}

// 显示上一张卡片
function showPreviousCard() {
    currentCardIndex = (currentCardIndex - 1 + filteredCards.length) % filteredCards.length;
    displayCard(currentCardIndex);
}

// 显示下一张卡片
function showNextCard() {
    currentCardIndex = (currentCardIndex + 1) % filteredCards.length;
    displayCard(currentCardIndex);
}

// 随机打乱卡片
function shuffleCards() {
    // Fisher-Yates 洗牌算法
    for (let i = filteredCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [filteredCards[i], filteredCards[j]] = [filteredCards[j], filteredCards[i]];
    }
    
    // 重置索引并显示第一张卡片
    currentCardIndex = 0;
    displayCard(currentCardIndex);
}

// 筛选卡片
function filterCards() {
    const selectedCategory = categorySelect.value;
    
    if (selectedCategory === 'all') {
        filteredCards = [...cardData];
    } else {
        filteredCards = cardData.filter(card => card.label === selectedCategory);
    }
    
    // 重置索引并显示第一张卡片
    currentCardIndex = 0;
    displayCard(currentCardIndex);
}

// 朗读卡片内容
function speakCardContent() {
    if (!speechSynthesis) {
        alert('您的浏览器不支持语音朗读功能');
        return;
    }
    
    // 停止当前正在进行的语音
    speechSynthesis.cancel();
    
    // 获取当前需要朗读的内容
    let contentToSpeak;
    if (flashcard.classList.contains('flipped')) {
        // 朗读背面内容
        contentToSpeak = cardBackContent.textContent;
    } else {
        // 朗读正面内容
        contentToSpeak = cardFrontContent.textContent;
    }
    
    // 创建语音合成请求
    const utterance = new SpeechSynthesisUtterance(contentToSpeak);
    
    // 设置合适的语音和语言
    if (contentToSpeak.includes(' - ')) {
        // 如果内容包含中英文，分别设置语言
        const [chinese, english] = contentToSpeak.split(' - ');
        
        // 朗读中文部分
        const chineseUtterance = new SpeechSynthesisUtterance(chinese);
        chineseUtterance.lang = 'zh-CN';
        
        // 朗读英文部分
        const englishUtterance = new SpeechSynthesisUtterance(english);
        englishUtterance.lang = 'en-US';
        
        // 先朗读中文，再朗读英文
        speechSynthesis.speak(chineseUtterance);
        chineseUtterance.onend = function() {
            speechSynthesis.speak(englishUtterance);
        };
    } else {
        // 根据内容语言设置语音
        if (/[\u4e00-\u9fa5]/.test(contentToSpeak)) {
            utterance.lang = 'zh-CN';
        } else {
            utterance.lang = 'en-US';
        }
        speechSynthesis.speak(utterance);
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', initApp);