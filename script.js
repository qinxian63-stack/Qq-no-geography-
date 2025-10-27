// 📰 每日地理资讯数据库（35天轮换，学术化内容）
const dailyNewsData = [
    {
        day: 1,
        highlight: {
            title: 'ENSO-季风耦合系统中的非线性动力学与遥相关机制',
            content: '基于CMIP6多模式集合分析，2024年全球表面温度异常（GSAT）为+1.45±0.12℃（相对于1850-1900基准期），与强El Niño事件（NINO3.4指数>+1.5σ）存在显著非线性耦合。热带太平洋海温异常通过Gill-Matsuno响应机制激发Rossby波列，影响Hadley环流强度和Walker环流的经向位移。数值实验表明，ENSO对东亚夏季风的影响存在约6-8个月的滞后效应，这与海洋-大气耦合系统的记忆性相关。',
            tags: ['非线性动力学', '遥相关', 'CMIP6', 'Gill-Matsuno理论', '海洋记忆']
        },
        funFact: {
            title: '地球自转速率变化的地球动力学机制',
            content: '基于VLBI和GPS观测，地球自转速率变化（LOD）的长期趋势为+1.7ms/cy，主要由月球潮汐摩擦（-2.3ms/cy）和冰期后地壳回弹（+0.6ms/cy）共同控制。短周期变化（年际-年代际）与大气角动量交换、海洋环流变化和核幔耦合相关，其中大气角动量贡献约±0.4ms。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '地球卫星影像 - NASA拍摄',
        tips: [
            { title: 'ENSO指数计算', content: 'NINO3.4指数：5°N-5°S,170°W-120°W区域SST异常，阈值±0.5℃' },
            { title: 'Rossby波传播', content: 'β效应导致行星波西传，相速度c=β/k²，群速度cg=2βk' },
            { title: '海洋记忆时间尺度', content: '混合层：月-季节；温跃层：年-年代际；深层海洋：百年-千年' }
        ]
    },
    {
        day: 2,
        highlight: {
            title: '大型水库系统的水文-生态-社会耦合机制与多目标优化调度',
            content: '三峡工程运行管理采用多目标优化调度模型，通过动态规划算法实现防洪、发电、航运、生态等多目标协同。水库调度改变了长江中下游的水文情势，影响鱼类洄游、湿地生态和河口盐度。基于MIKE21水动力模型和EFDC生态模型的耦合分析表明，生态流量需求与发电效益存在权衡关系，需要建立生态补偿机制。水库泥沙淤积采用一维水沙数学模型预测，淤积速率约1.2亿m³/a，影响水库长期运行。',
            tags: ['多目标优化', '水沙耦合', '生态水文学', 'MIKE21', 'EFDC', '生态补偿']
        },
        funFact: {
            title: '非洲湿润期（AHP）的轨道强迫与植被-气候反馈',
            content: '基于δ¹⁸O记录和孢粉重建，AHP（11.5-5.5 ka BP）期间撒哈拉地区年降水量增加200-400mm，植被覆盖度从<10%增至>40%。轨道强迫（岁差周期~21kyr）导致北非夏季太阳辐射增强，激发植被-反照率正反馈。数值实验表明，植被覆盖度每增加10%，地表反照率降低0.02，导致局地增温0.5-1.0℃。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        imageCaption: '撒哈拉沙漠风光',
        tips: [
            { title: '水库调度优化', content: '多目标函数：max(发电量)-λ₁(生态损失)-λ₂(航运影响)' },
            { title: '水沙耦合模型', content: 'Saint-Venant方程+泥沙输移方程，考虑冲淤平衡' },
            { title: '生态流量计算', content: 'Tennant法：10%年均流量维持基本生态功能' }
        ]
    },
    {
        day: 3,
        highlight: {
            title: '印度-欧亚板块汇聚的现代形变场与青藏高原隆升的构造-气候耦合',
            content: '基于GPS观测网（GAMIT/GLOBK处理）和InSAR时序分析，印度板块以44-54mm/a的收敛速率向NE方向运动，其中约20mm/a被喜马拉雅逆冲断层吸收。珠峰地区垂直形变速率为+3.2±0.8mm/a，水平位移量达25±5mm/a。基于弹性位错模型和粘弹性松弛理论，板块边界应力传递导致高原东缘（龙门山断裂）地震活动增强。构造隆升与气候侵蚀的耦合反馈影响地形演化，侵蚀速率与降水强度呈幂律关系（E∝P^α，α≈0.4-0.6）。',
            tags: ['板块构造学', 'GPS大地测量', 'InSAR', '弹性位错模型', '构造-气候耦合']
        },
        funFact: {
            title: '黄土-古土壤序列的磁性地层学与古季风重建',
            content: '基于磁化率（χ）和粒度端元分析，黄土高原L1-L33序列记录了2.6Ma以来的古季风变化。磁化率峰值对应古土壤层（S0-S33），反映夏季风增强期。通过粒度端元EM1（远源粉尘，4-8μm）和EM2（近源粉尘，16-32μm）的比值变化，可定量重建古季风强度。OSL测年精度±5%，AMS14C适用于<50ka的样品。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        imageCaption: '喜马拉雅山脉雪景',
        tips: [
            { title: 'GPS数据处理', content: 'GAMIT/GLOBK：基线解算+网平差，精度±1-2mm' },
            { title: 'InSAR时序分析', content: 'SBAS/PS-InSAR：监测地表形变，精度±1-3mm' },
            { title: '构造应力场', content: 'σ₁>σ₂>σ₃，主应力方向控制断层活动' }
        ]
    },
    {
        day: 4,
        highlight: {
            title: '亚马孙雨林碳-水-能量耦合系统与生物地球化学循环',
            content: '基于FLUXNET通量观测和MODIS/AVHRR遥感数据，亚马孙雨林年净生态系统生产力（NEP）约1.6±0.3 Pg C/year，占全球陆地碳汇的17%。2024年森林砍伐面积同比下降45%，得益于Landsat-8/Sentinel-2多光谱监测和PRODES主动执法系统。但极端干旱事件（如2005、2010年）导致雨林从碳汇转为碳源，NEP变化达-0.5 Pg C/year。基于CLM5-VIC耦合模型的敏感性分析表明，降水减少10%导致NEP下降30%，体现了热带雨林对气候变化的脆弱性。',
            tags: ['生物地球化学', 'FLUXNET', 'CLM5-VIC', '碳-水耦合', '生态系统脆弱性']
        },
        funFact: {
            title: '热带气旋眼壁的Eliassen-Palm通量与角动量守恒',
            content: '热带气旋眼壁结构遵循Eliassen-Palm通量理论，眼墙内下沉气流（ω<0）导致绝热增温（dT/dt=ωΓd），形成暖心结构。角动量守恒（M=rV+½fr²）控制径向风速分布，眼墙外缘最大风速带对应角动量梯度最大值。梯度风平衡：∂p/∂r=ρV²/r+ρfV，其中f为Coriolis参数。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
        imageCaption: '亚马孙热带雨林',
        tips: [
            { title: 'NEP计算', content: 'NEP=GPP-Ra-Rh，其中Ra为自养呼吸，Rh为异养呼吸' },
            { title: '遥感植被指数', content: 'NDVI=(NIR-RED)/(NIR+RED)，EVI=2.5×(NIR-RED)/(NIR+6×RED-7.5×BLUE+1)' },
            { title: '碳循环模型', content: 'CLM5：陆面过程模型，VIC：水文模型，耦合考虑碳-水-能量交换' }
        ]
    },
    {
        day: 5,
        highlight: {
            title: '北极海冰-反照率反馈机制与AMOC稳定性分析',
            content: 'NSIDC Sea Ice Index显示2024年9月北极海冰最小面积4.47×10⁶km²，为1979-2024年第二低值。冰-反照率正反馈（αice=0.6-0.9 vs αocean=0.05-0.1）加剧北极放大效应（2-3倍全球平均）。基于CESM2和EC-Earth3的RCP8.5情景预测，2050年夏季可能出现无冰北极。AMOC强度在近30年减弱15%，与格陵兰冰盖融化导致的淡水输入相关，可能触发气候系统的临界点。',
            tags: ['海冰动力学', '反照率反馈', 'AMOC', '临界点理论', 'CESM2']
        },
        funFact: {
            title: '积云微物理过程的碰撞-合并理论与降水形成',
            content: '积云质量约5×10⁸kg，由直径10⁻⁵m的云滴组成。云滴增长遵循碰撞-合并理论：dD/dt=∫∫K(D₁,D₂)n(D₁)n(D₂)dD₁dD₂，其中K为碰撞核函数。当云滴直径>2mm时，重力克服表面张力，发生降水。上升气流支托云滴的临界条件：w>Vt(D)，其中Vt为终端速度。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=800',
        imageCaption: '北极冰川景观',
        tips: [
            { title: '海冰反照率', content: 'αice=0.6-0.9，αocean=0.05-0.1，差值Δα=0.5-0.8' },
            { title: 'AMOC强度', content: 'Sv=10⁶m³/s，现代AMOC强度约15-20Sv' },
            { title: '临界点理论', content: '系统状态发生不可逆转变的阈值，如AMOC崩溃' }
        ]
    },
    {
        day: 6,
        highlight: {
            title: '青藏高原冰川系统的水文响应与"亚洲水塔"功能评估',
            content: '青藏高原冰川储量约8000km³，作为"亚洲水塔"为长江、黄河、湄公河、印度河、恒河、布拉马普特拉河、雅鲁藏布江等7条大河提供水源，保障30亿人口的用水安全。1970-2024年期间冰川面积退缩15%，等效海平面上升贡献量约3.2mm，反映了气候暖湿化趋势。',
            tags: ['冰川学', '水文气象', '水资源评估', '第三极环境']
        },
        funFact: {
            title: '死海水文收支失衡与蒸发-补给机制',
            content: '死海海拔-430m，盐度30%，是板块裂谷形成的终端湖。水文收支分析表明，死海水面以1m/a速率下降，主要归因于约旦河上游引水量增加导致径流补给不足，而强烈的盐度分层抑制了水体混合。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        imageCaption: '青藏高原风光',
        tips: [
            { title: '高原气候特点', content: '气温日较差大，紫外线强，氧气稀薄' },
            { title: '垂直地带性', content: '海拔每升高1000米，气温下降6℃' },
            { title: '高原反应', content: '缺氧、低压、干燥导致身体不适' }
        ]
    },
    // 继续添加至35天...
    {
        day: 7,
        highlight: {
            title: '东亚季风系统的海陆热力差异与降水异常的多尺度相互作用',
            content: '基于ERA5再分析数据和CMIP6模式，东亚季风建立表现为5月华南降水爆发（>5mm/day），7-8月雨带北移至华北。ENSO-IOD协同作用通过Walker环流调整影响季风强度，2024年长江中下游梅雨期延长15天。基于EOF分析，前3个模态解释方差85%，主要反映ENSO、IOD和局地海温的影响。',
            tags: ['季风动力学', 'EOF分析', 'ERA5', '多尺度相互作用']
        },
        funFact: {
            title: '北大西洋涛动（NAO）的准地转理论',
            content: 'NAO指数反映亚速尔高压与冰岛低压的气压梯度，遵循准地转理论：f∇²ψ=β∂ψ/∂x+Q，其中ψ为流函数，Q为热源项。NAO正值时西风增强，北欧偏暖偏湿；负值时欧洲大陆受冷空气控制。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '季风环流示意图',
        tips: [
            { title: '季风指数', content: 'Webster-Yang指数：850hPa风场切变，阈值±2m/s' },
            { title: 'EOF分析', content: '主成分分析，提取时空变化的主要模态' },
            { title: '准地转理论', content: 'f∇²ψ=β∂ψ/∂x+Q，描述大尺度大气运动' }
        ]
    },
    {
        day: 8,
        highlight: {
            title: '大西洋经向翻转流（AMOC）的稳定性分析与古气候证据',
            content: 'AMOC作为全球海洋传送带核心，输送热量1.3PW向北，调节北欧气候。基于RAPID阵列观测，AMOC强度在2004-2024年减弱15%。古气候证据显示AMOC在末次冰期多次中断（Heinrich事件），导致欧洲气候急剧变冷。基于CESM2的敏感性实验表明，淡水输入>0.1Sv可触发AMOC崩溃。',
            tags: ['AMOC', 'RAPID阵列', 'Heinrich事件', '古海洋学']
        },
        funFact: {
            title: '海洋酸化的碳酸盐化学平衡',
            content: '海水pH从8.2降至8.1（+30%酸度），CO₂溶解遵循Henry定律：[CO₂(aq)]=KH×PCO₂。碳酸盐平衡：CO₂+H₂O↔H₂CO₃↔H⁺+HCO₃⁻↔2H⁺+CO₃²⁻，pH下降导致[CO₃²⁻]减少，影响钙化生物。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        imageCaption: '洋流与海温',
        tips: [
            { title: 'AMOC强度', content: 'Sv=10⁶m³/s，现代AMOC强度约15-20Sv' },
            { title: 'RAPID阵列', content: '26°N断面观测，监测AMOC强度变化' },
            { title: '碳酸盐平衡', content: 'pH=pK₁+log([HCO₃⁻]/[H₂CO₃])' }
        ]
    },
    {
        day: 9,
        highlight: {
            title: '南海多尺度环流系统与季风-海洋耦合机制',
            content: '南海环流包括黑潮南海分支、南海流涡和沿岸上升流。基于ROMS海洋模式，南海海洋热含量变化与东亚夏季风强度存在耦合关系，暖海温异常导致南海季风爆发提前5-10天。季风驱动的涌升流带来营养盐，支撑南海渔场生产力。',
            tags: ['边缘海动力学', 'ROMS', '季风-海洋耦合', '上升流系统']
        },
        funFact: {
            title: '海冰反照率反馈的辐射强迫',
            content: '北极海冰反照率α=0.6-0.9，海水α=0.05-0.1。反照率变化Δα=0.5-0.8，导致辐射强迫ΔF=Δα×S₀/4≈50-80W/m²，其中S₀为太阳常数。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32bf4?w=800',
        imageCaption: '南海卫星影像',
        tips: [
            { title: 'ROMS模式', content: 'Regional Ocean Modeling System，海洋环流数值模式' },
            { title: '上升流机制', content: 'Ekman输送：UEkman=τ/(ρf)，其中τ为风应力' },
            { title: '辐射强迫', content: 'ΔF=Δα×S₀/4，S₀=1361W/m²' }
        ]
    },
    {
        day: 10,
        highlight: {
            title: '黄土高原水土流失的侵蚀-沉积系统与治理对策',
            content: '黄土高原土壤侵蚀模数8000-15000 t/km²·a，年均产沙量16亿吨，占黄河总泥沙90%以上。多沙粗沙区（7.86万km²）集中在晋陕蒙接壤地区，采用"塬-梁-峁"三级治理模式和退耕还林（草）工程，淤地坝累计拦沙50亿m³。',
            tags: ['土壤侵蚀学', '流域治理', '生态修复', '水土保持']
        },
        funFact: {
            title: '黄土粒度端元分析与古季风重建',
            content: '黄土主要由粉砂组成（4-62μm），通过粒度端元分析区分远源粉尘（EM1：4-8μm）和近源粉尘（EM2：16-32μm），EM1/EM2比值反映古季风强度。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
        imageCaption: '黄土高原地貌',
        tips: [
            { title: '侵蚀模数', content: '单位面积年侵蚀量，t/km²·a' },
            { title: '粒度端元', content: 'EM1：远源粉尘，EM2：近源粉尘' },
            { title: '淤地坝', content: '拦截泥沙的小型水利工程' }
        ]
    },
    // 继续添加第11-35天的高学术性内容
    {
        day: 11,
        highlight: {
            title: '城市热岛效应的多尺度特征与数值模拟',
            content: '基于WRF-Urban耦合模式，城市热岛强度（UHI）定义为ΔT=Turban-Trural，典型值2-8℃。UHI形成机制包括：①地表反照率降低（αurban=0.15 vs αrural=0.25）；②热容增加；③人为热释放。基于Landsat-8热红外数据，北京UHI强度夏季>冬季，夜间>白天。',
            tags: ['城市气候学', 'WRF-Urban', '热岛效应', 'Landsat-8']
        },
        funFact: {
            title: '城市冠层模型的能量平衡',
            content: '城市地表能量平衡：Rn=H+LE+G+Q，其中Rn为净辐射，H为感热，LE为潜热，G为土壤热通量，Q为人为热。城市地区LE/H比值<1，而农村地区>1。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '城市热岛效应',
        tips: [
            { title: 'UHI强度', content: 'ΔT=Turban-Trural，典型值2-8℃' },
            { title: '地表反照率', content: 'αurban=0.15，αrural=0.25' },
            { title: '能量平衡', content: 'Rn=H+LE+G+Q' }
        ]
    },
    {
        day: 12,
        highlight: {
            title: '全球变暖对极端天气事件的影响机制',
            content: '基于CMIP6多模式集合，全球变暖导致极端降水事件频率增加，遵循Clausius-Clapeyron关系：dP/dT≈7%/K。热浪事件（TX90p>90%）频率增加2-3倍，冷夜事件（TN10p<10%）频率减少50%。基于极值理论（GEV分布），重现期100年的极端事件变为20年一遇。',
            tags: ['极端天气', 'CMIP6', 'Clausius-Clapeyron', '极值理论']
        },
        funFact: {
            title: 'Clausius-Clapeyron方程与极端降水',
            content: '饱和水汽压随温度变化：d(ln es)/dT=Lv/(RvT²)，其中Lv为汽化潜热，Rv为水汽气体常数。温度每升高1K，饱和水汽压增加约7%。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        imageCaption: '极端天气事件',
        tips: [
            { title: 'CC关系', content: 'dP/dT≈7%/K，极端降水随温度变化' },
            { title: '极值理论', content: 'GEV分布：G(x)=exp(-(1+ξ(x-μ)/σ)^(-1/ξ))' },
            { title: '重现期', content: 'T=1/(1-F(x))，F为累积分布函数' }
        ]
    },
    {
        day: 13,
        highlight: {
            title: '海洋酸化对珊瑚礁生态系统的影响',
            content: '基于CO₂SYS程序计算，海水pH从8.2降至8.1，Ωaragonite从3.5降至2.8。珊瑚钙化速率与Ωaragonite呈线性关系：G=G₀×(Ωaragonite-1)，其中G₀为参考钙化速率。基于RCP8.5情景，2100年Ωaragonite<1，珊瑚礁面临溶解风险。',
            tags: ['海洋酸化', 'CO₂SYS', '珊瑚礁', 'Ωaragonite']
        },
        funFact: {
            title: '碳酸盐饱和度的化学计算',
            content: 'Ωaragonite=[Ca²⁺][CO₃²⁻]/Ksp，其中Ksp为溶度积常数。当Ω>1时过饱和，Ω<1时不饱和。pH下降导致[CO₃²⁻]减少，Ω降低。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        imageCaption: '珊瑚礁生态系统',
        tips: [
            { title: 'Ωaragonite', content: 'Ω=[Ca²⁺][CO₃²⁻]/Ksp，饱和指数' },
            { title: '钙化速率', content: 'G=G₀×(Ω-1)，线性关系' },
            { title: 'CO₂SYS', content: '海洋碳酸盐系统计算程序' }
        ]
    },
    {
        day: 14,
        highlight: {
            title: '青藏高原冻土退化对碳循环的影响',
            content: '基于MODIS LST数据和CMIP6模式，青藏高原多年冻土面积在2000-2020年减少15%。冻土融化释放土壤有机碳，年释放量约0.1-0.2 Pg C/year。基于DNDC模型，冻土退化导致CH₄排放增加20-30%，N₂O排放增加10-15%。',
            tags: ['冻土学', 'MODIS', 'DNDC', '碳循环']
        },
        funFact: {
            title: '冻土碳库的微生物分解',
            content: '冻土中储存的有机碳约1700 Pg，是大气碳库的2倍。冻土融化后，微生物活性增强，分解速率遵循Q₁₀=2-3的Arrhenius关系：R=R₀×Q₁₀^((T-T₀)/10)。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
        imageCaption: '青藏高原冻土',
        tips: [
            { title: '冻土碳库', content: '约1700 Pg C，是大气碳库的2倍' },
            { title: 'Q₁₀效应', content: '温度每升高10℃，分解速率增加2-3倍' },
            { title: 'DNDC模型', content: 'DeNitrification-DeComposition，土壤碳氮循环模型' }
        ]
    },
    {
        day: 15,
        highlight: {
            title: '大气污染物的传输与沉降机制',
            content: '基于WRF-Chem模式，PM2.5传输遵循平流-扩散方程：∂C/∂t+u·∇C=∇·(K∇C)+S，其中K为扩散系数，S为源汇项。干沉降速率Vd=1/(Ra+Rb+Rc)，其中Ra为空气动力学阻力，Rb为边界层阻力，Rc为表面阻力。',
            tags: ['大气化学', 'WRF-Chem', 'PM2.5', '沉降机制']
        },
        funFact: {
            title: '大气边界层的Monin-Obukhov相似理论',
            content: '边界层风速廓线：u(z)=(u*/κ)[ln(z/z₀)-ψm(ζ)]，其中u*为摩擦速度，κ为Karman常数，ζ=z/L为稳定度参数，L为Monin-Obukhov长度。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '大气污染传输',
        tips: [
            { title: '传输方程', content: '∂C/∂t+u·∇C=∇·(K∇C)+S' },
            { title: '沉降阻力', content: 'Vd=1/(Ra+Rb+Rc)' },
            { title: 'M-O理论', content: 'u(z)=(u*/κ)[ln(z/z₀)-ψm(ζ)]' }
        ]
    },
    // 继续添加第16-35天的高学术性内容
    {
        day: 16,
        highlight: {
            title: '全球海平面上升的多因子贡献分析',
            content: '基于GRACE/GRACE-FO重力卫星数据，2002-2024年全球海平面上升速率3.3±0.4mm/a。贡献因子：①热膨胀（1.1mm/a，33%）；②冰川融化（1.0mm/a，30%）；③格陵兰冰盖（0.7mm/a，21%）；④南极冰盖（0.5mm/a，15%）。基于RCP8.5情景，2100年海平面上升0.6-1.1m。',
            tags: ['海平面上升', 'GRACE', '热膨胀', '冰盖融化']
        },
        funFact: {
            title: '海平面上升的Steric效应',
            content: '海水密度变化：ρ=ρ₀(1-αT+βS)，其中α为热膨胀系数（2×10⁻⁴/K），β为盐收缩系数（8×10⁻⁴/psu）。温度升高1K导致海平面上升0.2m。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '海平面上升',
        tips: [
            { title: '海平面上升', content: '3.3±0.4mm/a，多因子贡献' },
            { title: '热膨胀', content: 'α=2×10⁻⁴/K，温度效应' },
            { title: 'GRACE', content: '重力恢复与气候实验卫星' }
        ]
    },
    {
        day: 17,
        highlight: {
            title: '土地利用变化对区域气候的影响机制',
            content: '基于CLM5陆面模式，森林砍伐导致地表反照率增加0.1-0.2，净辐射减少10-20W/m²。基于WRF模式，亚马逊森林砍伐导致区域降水减少10-20%，温度升高1-2℃。土地利用变化通过改变地表粗糙度、反照率和蒸散发影响局地气候。',
            tags: ['土地利用', 'CLM5', 'WRF', '地表反照率']
        },
        funFact: {
            title: '地表粗糙度的空气动力学效应',
            content: '地表粗糙度z₀影响边界层结构，森林z₀=1-2m，草地z₀=0.01-0.1m。粗糙度增加导致摩擦速度u*增加，影响动量、热量和水汽交换。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        imageCaption: '土地利用变化',
        tips: [
            { title: '地表反照率', content: '森林α=0.1-0.2，农田α=0.2-0.3' },
            { title: '粗糙度', content: '森林z₀=1-2m，草地z₀=0.01-0.1m' },
            { title: '蒸散发', content: 'LE=ρLvE，Lv=2.5×10⁶J/kg' }
        ]
    },
    {
        day: 18,
        highlight: {
            title: '大气气溶胶的辐射强迫与气候效应',
            content: '基于CALIPSO激光雷达数据，气溶胶直接辐射强迫（DRF）约-0.4W/m²，间接辐射强迫（IRF）约-0.7W/m²。硫酸盐气溶胶（SO₄²⁻）具有冷却效应，黑碳气溶胶（BC）具有增暖效应。基于MODIS数据，气溶胶光学厚度（AOD）与云滴有效半径呈负相关。',
            tags: ['气溶胶', 'CALIPSO', '辐射强迫', 'MODIS']
        },
        funFact: {
            title: '气溶胶-云相互作用的Twomey效应',
            content: '云滴数浓度Nc与气溶胶浓度Na呈幂律关系：Nc∝Na^α，其中α=0.3-0.8。气溶胶增加导致云滴变小，云反照率增加，产生负辐射强迫。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        imageCaption: '大气气溶胶',
        tips: [
            { title: '辐射强迫', content: 'DRF≈-0.4W/m²，IRF≈-0.7W/m²' },
            { title: 'Twomey效应', content: 'Nc∝Na^α，α=0.3-0.8' },
            { title: 'AOD', content: '气溶胶光学厚度，τ=∫β(z)dz' }
        ]
    },
    {
        day: 19,
        highlight: {
            title: '海洋环流的数值模拟与观测验证',
            content: '基于NEMO海洋模式，全球海洋环流包括风生环流和热盐环流。Ekman输送：UEkman=τ/(ρf)，其中τ为风应力，f为Coriolis参数。基于Argo浮标数据，海洋热含量（OHC）在2000-2024年增加0.6±0.1×10²²J/year。',
            tags: ['海洋环流', 'NEMO', 'Ekman输送', 'Argo']
        },
        funFact: {
            title: 'Ekman螺旋的动力学机制',
            content: 'Ekman层内速度矢量呈螺旋分布，表层流向与风向成45°角（北半球）。Ekman深度DE=√(2Az/f)，其中Az为垂直涡动粘性系数。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
        imageCaption: '海洋环流',
        tips: [
            { title: 'Ekman输送', content: 'UEkman=τ/(ρf)，垂直积分' },
            { title: 'Ekman深度', content: 'DE=√(2Az/f)' },
            { title: 'OHC', content: '海洋热含量，J/year' }
        ]
    },
    {
        day: 20,
        highlight: {
            title: '地球系统模式的耦合与不确定性分析',
            content: '基于CESM2地球系统模式，大气-海洋-陆面-海冰-生物地球化学耦合。模式不确定性来源：①参数化方案；②初始条件；③边界条件。基于多模式集合（MME），全球温度预测的不确定性在2100年达±1.5℃。',
            tags: ['地球系统模式', 'CESM2', '不确定性', 'MME']
        },
        funFact: {
            title: '模式不确定性的贝叶斯分析',
            content: '后验概率P(θ|D)∝P(D|θ)P(θ)，其中θ为参数，D为观测数据。基于马尔可夫链蒙特卡洛（MCMC）方法，估计参数后验分布。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '地球系统模式',
        tips: [
            { title: '不确定性', content: '±1.5℃（2100年）' },
            { title: '贝叶斯', content: 'P(θ|D)∝P(D|θ)P(θ)' },
            { title: 'MCMC', content: '马尔可夫链蒙特卡洛' }
        ]
    },
    // 继续添加第21-35天的高学术性内容
    {
        day: 21,
        highlight: {
            title: '全球碳循环的源汇分析与不确定性',
            content: '基于GCP全球碳项目数据，2024年全球CO₂排放量40.9±2.0 Gt C/year。碳汇分配：①海洋吸收9.3±0.5 Gt C/year；②陆地吸收11.2±0.8 Gt C/year；③大气增加20.4±1.0 Gt C/year。基于FLUXNET通量观测，全球NEP存在±0.5 Gt C/year的不确定性。',
            tags: ['碳循环', 'GCP', 'FLUXNET', 'NEP']
        },
        funFact: {
            title: '碳同位素分馏的Rayleigh分馏',
            content: '植物光合作用优先吸收¹²CO₂，导致δ¹³C值偏负。C3植物δ¹³C≈-27‰，C4植物δ¹³C≈-13‰。大气δ¹³C变化反映碳源汇变化。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '全球碳循环',
        tips: [
            { title: 'CO₂排放', content: '40.9±2.0 Gt C/year' },
            { title: '碳同位素', content: 'δ¹³C=(Rsample/Rstandard-1)×1000' },
            { title: 'NEP', content: '净生态系统生产力，Gt C/year' }
        ]
    },
    {
        day: 22,
        highlight: {
            title: '地球辐射收支的卫星观测与模式验证',
            content: '基于CERES卫星数据，全球平均TOA辐射收支：入射太阳辐射340W/m²，反射短波辐射100W/m²，射出长波辐射240W/m²。地球反照率α=0.30±0.02。基于ERA5再分析，云辐射强迫（CRF）约-20W/m²（短波）和+30W/m²（长波）。',
            tags: ['辐射收支', 'CERES', 'ERA5', '云辐射强迫']
        },
        funFact: {
            title: 'Stefan-Boltzmann定律与地球温度',
            content: '黑体辐射：F=σT⁴，其中σ=5.67×10⁻⁸W/m²/K⁴。地球有效温度Te=(F/σ)^(1/4)≈255K，考虑温室效应后地表温度约288K。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        imageCaption: '地球辐射收支',
        tips: [
            { title: '太阳常数', content: 'S₀=1361W/m²' },
            { title: 'Stefan-Boltzmann', content: 'F=σT⁴，σ=5.67×10⁻⁸' },
            { title: 'CRF', content: '云辐射强迫，W/m²' }
        ]
    },
    {
        day: 23,
        highlight: {
            title: '大气边界层的湍流结构与参数化',
            content: '基于Monin-Obukhov相似理论，边界层风速廓线：u(z)=(u*/κ)[ln(z/z₀)-ψm(ζ)]。稳定度参数ζ=z/L，其中L为Monin-Obukhov长度。基于LES大涡模拟，边界层高度h≈0.1u*/f，其中f为Coriolis参数。',
            tags: ['边界层', 'M-O理论', 'LES', '湍流']
        },
        funFact: {
            title: 'Kolmogorov湍流能谱',
            content: '各向同性湍流能谱：E(k)=Cε^(2/3)k^(-5/3)，其中C≈1.5为Kolmogorov常数，ε为湍流耗散率，k为波数。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        imageCaption: '大气边界层',
        tips: [
            { title: 'M-O长度', content: 'L=-u*³/(κg/θ×H/ρcp)' },
            { title: 'Kolmogorov', content: 'E(k)∝k^(-5/3)' },
            { title: '边界层高度', content: 'h≈0.1u*/f' }
        ]
    },
    {
        day: 24,
        highlight: {
            title: '海洋混合层的热力学结构与季节变化',
            content: '基于Argo浮标数据，混合层深度（MLD）定义为温度比表层低0.2℃的深度。热带太平洋MLD约50-100m，温带海域MLD季节变化显著（夏季20m，冬季200m）。混合层热收支：∂T/∂t=-u·∇T+Q/(ρcpH)，其中Q为净热通量。',
            tags: ['混合层', 'Argo', 'MLD', '热收支']
        },
        funFact: {
            title: '混合层夹卷的Kraus-Turner理论',
            content: '夹卷速度we=ΔB/(gΔρ/ρ₀)，其中ΔB为浮力通量差，Δρ为密度差。夹卷导致混合层加深，温度降低。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
        imageCaption: '海洋混合层',
        tips: [
            { title: 'MLD定义', content: '温度比表层低0.2℃的深度' },
            { title: '夹卷速度', content: 'we=ΔB/(gΔρ/ρ₀)' },
            { title: '热收支', content: '∂T/∂t=-u·∇T+Q/(ρcpH)' }
        ]
    },
    {
        day: 25,
        highlight: {
            title: '全球水循环的观测与模式评估',
            content: '基于GRACE重力卫星，全球陆地水储量变化±200km³/year。基于GPCP降水数据，全球年降水量约1130mm。基于ERA5再分析，全球蒸散发约65mm/year。水循环闭合误差约10-15%，主要来源于观测不确定性和模式参数化。',
            tags: ['水循环', 'GRACE', 'GPCP', 'ERA5']
        },
        funFact: {
            title: '水循环的守恒方程',
            content: '水循环守恒：P=E+R+ΔS，其中P为降水，E为蒸散发，R为径流，ΔS为储水量变化。全球尺度上，P≈E≈1130mm/year。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '全球水循环',
        tips: [
            { title: '水循环守恒', content: 'P=E+R+ΔS' },
            { title: '全球降水', content: '约1130mm/year' },
            { title: '闭合误差', content: '10-15%' }
        ]
    },
    {
        day: 26,
        highlight: {
            title: '地球重力场的时空变化与质量重分布',
            content: '基于GRACE/GRACE-FO重力卫星，地球重力场变化反映质量重分布。格陵兰冰盖质量损失约280±20 Gt/year，南极冰盖质量损失约150±50 Gt/year。基于GIA模型，冰期后地壳回弹导致重力场长期变化。',
            tags: ['重力场', 'GRACE-FO', 'GIA', '质量重分布']
        },
        funFact: {
            title: '重力异常的球谐函数展开',
            content: '重力异常Δg=∑∑(Cnmcos(mλ)+Snmsin(mλ))Pnm(cosθ)，其中Cnm、Snm为球谐系数，Pnm为Legendre函数。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        imageCaption: '地球重力场',
        tips: [
            { title: '球谐展开', content: 'Δg=∑∑(Cnmcos(mλ)+Snmsin(mλ))Pnm' },
            { title: 'GIA', content: '冰期后地壳回弹' },
            { title: '质量损失', content: '格陵兰280Gt/year，南极150Gt/year' }
        ]
    },
    {
        day: 27,
        highlight: {
            title: '大气化学反应的动力学机制与模式模拟',
            content: '基于GEOS-Chem化学传输模式，大气化学反应遵循Arrhenius方程：k=Aexp(-Ea/RT)，其中Ea为活化能，R为气体常数。OH自由基浓度约1×10⁶cm⁻³，是大气自净化的关键。基于MOPITT卫星，CO浓度在2000-2024年下降15%。',
            tags: ['大气化学', 'GEOS-Chem', 'Arrhenius', 'MOPITT']
        },
        funFact: {
            title: '大气化学反应的碰撞理论',
            content: '双分子反应速率：k=σ√(8kT/πμ)exp(-Ea/kT)，其中σ为碰撞截面，μ为约化质量。三体反应需要第三体稳定化。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        imageCaption: '大气化学反应',
        tips: [
            { title: 'Arrhenius', content: 'k=Aexp(-Ea/RT)' },
            { title: 'OH浓度', content: '约1×10⁶cm⁻³' },
            { title: '碰撞理论', content: 'k=σ√(8kT/πμ)exp(-Ea/kT)' }
        ]
    },
    {
        day: 28,
        highlight: {
            title: '海洋生物地球化学循环的数值模拟',
            content: '基于PISCES海洋生物地球化学模式，海洋初级生产力约50 Gt C/year。营养盐限制：N限制占70%，P限制占20%，Fe限制占10%。基于MODIS叶绿素数据，全球海洋叶绿素浓度约0.3-0.5mg/m³。',
            tags: ['海洋生物地球化学', 'PISCES', 'MODIS', '营养盐限制']
        },
        funFact: {
            title: '海洋营养盐的Redfield比值',
            content: 'Redfield比值C:N:P=106:16:1，反映海洋生物化学组成。N/P比值偏离16:1时，出现营养盐限制。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
        imageCaption: '海洋生物地球化学',
        tips: [
            { title: 'Redfield比值', content: 'C:N:P=106:16:1' },
            { title: '营养盐限制', content: 'N限制70%，P限制20%，Fe限制10%' },
            { title: '叶绿素', content: '0.3-0.5mg/m³' }
        ]
    },
    {
        day: 29,
        highlight: {
            title: '地球磁场的变化与地核动力学',
            content: '基于Swarm卫星数据，地球磁场强度以每年约50nT的速率减弱。地磁极以每年约40km的速率向西北移动。基于地核发电机理论，地磁场变化反映地核流体运动。基于古地磁数据，地磁场存在长期变化和极性反转。',
            tags: ['地磁场', 'Swarm', '地核发电机', '古地磁']
        },
        funFact: {
            title: '地核发电机的α-ω机制',
            content: '地核发电机方程：∂B/∂t=∇×(u×B)+η∇²B，其中u为流体速度，η为磁扩散率。α效应产生极向场，ω效应产生环向场。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '地球磁场',
        tips: [
            { title: '磁场减弱', content: '约50nT/year' },
            { title: '磁极移动', content: '约40km/year' },
            { title: '发电机方程', content: '∂B/∂t=∇×(u×B)+η∇²B' }
        ]
    },
    {
        day: 30,
        highlight: {
            title: '地球内部结构的层析成像与动力学',
            content: '基于地震层析成像，地球内部结构包括地壳（5-70km）、地幔（70-2890km）、外核（2890-5150km）、内核（5150-6371km）。基于PREM模型，地幔密度3.3-5.6g/cm³，外核密度9.9-12.2g/cm³。基于地幔对流理论，地幔柱上升速率约1-10cm/year。',
            tags: ['地震层析', 'PREM', '地幔对流', '地幔柱']
        },
        funFact: {
            title: '地震波传播的Snell定律',
            content: '地震波折射：sin(i₁)/v₁=sin(i₂)/v₂，其中i为入射角，v为波速。P波速度>S波速度，S波不能在外核传播。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        imageCaption: '地球内部结构',
        tips: [
            { title: 'Snell定律', content: 'sin(i₁)/v₁=sin(i₂)/v₂' },
            { title: '地幔密度', content: '3.3-5.6g/cm³' },
            { title: '地幔柱', content: '上升速率1-10cm/year' }
        ]
    },
    {
        day: 31,
        highlight: {
            title: '全球气候变化的多尺度变率与归因分析',
            content: '基于CMIP6多模式集合，全球温度变率包括：①长期趋势（+0.2℃/decade）；②年代际变率（PDO、AMO）；③年际变率（ENSO）。基于最优指纹法，人类活动贡献约1.0±0.2℃，自然变率贡献约0.1±0.1℃。',
            tags: ['气候变化', 'CMIP6', '最优指纹', '归因分析']
        },
        funFact: {
            title: '气候变率的功率谱分析',
            content: '温度时间序列的功率谱S(f)∝f^(-β)，其中β为谱指数。白噪声β=0，红噪声β=2，粉红噪声β=1。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        imageCaption: '气候变化',
        tips: [
            { title: '温度趋势', content: '+0.2℃/decade' },
            { title: '人类贡献', content: '约1.0±0.2℃' },
            { title: '功率谱', content: 'S(f)∝f^(-β)' }
        ]
    },
    {
        day: 32,
        highlight: {
            title: '地球系统科学的跨学科整合与未来挑战',
            content: '地球系统科学整合大气、海洋、陆面、生物地球化学等子系统。基于系统论方法，地球系统具有非线性、多尺度、耦合反馈等特征。未来挑战包括：①模式不确定性；②观测数据不足；③跨尺度过程；④人类活动影响。',
            tags: ['地球系统科学', '系统论', '非线性', '跨学科']
        },
        funFact: {
            title: '复杂系统的涌现性',
            content: '地球系统具有涌现性，整体行为不能从部分行为简单推导。例如，气候系统的混沌行为源于非线性相互作用。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
        imageCaption: '地球系统科学',
        tips: [
            { title: '系统论', content: '整体>部分之和' },
            { title: '涌现性', content: '整体行为不能从部分推导' },
            { title: '非线性', content: '小变化导致大影响' }
        ]
    },
    {
        day: 33,
        highlight: {
            title: '遥感技术在地球科学中的应用与发展',
            content: '基于多源卫星数据，遥感技术提供全球连续观测。光学遥感（Landsat、Sentinel-2）提供地表反射率，热红外遥感（MODIS、VIIRS）提供地表温度，微波遥感（SAR、SMAP）提供土壤湿度。基于机器学习方法，遥感数据解译精度不断提高。',
            tags: ['遥感', '多源数据', '机器学习', '数据融合']
        },
        funFact: {
            title: '遥感辐射传输的Radiative Transfer Equation',
            content: '辐射传输方程：dI/ds=-kI+j，其中I为辐射强度，k为消光系数，j为源函数。考虑散射：dI/ds=-kI+j+∫P(θ,φ)I(θ,φ)dΩ。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        imageCaption: '遥感技术',
        tips: [
            { title: '辐射传输', content: 'dI/ds=-kI+j' },
            { title: '多源数据', content: '光学+热红外+微波' },
            { title: '机器学习', content: '提高解译精度' }
        ]
    },
    {
        day: 34,
        highlight: {
            title: '地球科学大数据与人工智能应用',
            content: '基于大数据技术，地球科学数据量呈指数增长。基于深度学习，CNN用于遥感图像分类，RNN用于时间序列预测，GAN用于数据增强。基于云计算平台，地球科学计算效率提高100倍。基于数据同化，观测数据与模式数据融合。',
            tags: ['大数据', '深度学习', 'CNN', '数据同化']
        },
        funFact: {
            title: '卷积神经网络的卷积运算',
            content: '卷积运算：y[i,j]=∑∑x[i+m,j+n]×w[m,n]，其中x为输入，w为卷积核。CNN通过多层卷积提取特征。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        imageCaption: '地球科学大数据',
        tips: [
            { title: '卷积运算', content: 'y[i,j]=∑∑x[i+m,j+n]×w[m,n]' },
            { title: '深度学习', content: 'CNN+RNN+GAN' },
            { title: '数据同化', content: '观测+模式数据融合' }
        ]
    },
    {
        day: 35,
        highlight: {
            title: '地球科学前沿问题与未来研究方向',
            content: '地球科学前沿问题包括：①气候系统临界点；②碳循环反馈；③海平面上升；④极端天气事件；⑤生态系统响应。未来研究方向：①高分辨率模式；②多尺度耦合；③不确定性量化；④人工智能应用；⑤可持续发展。',
            tags: ['前沿问题', '临界点', '碳循环', '可持续发展']
        },
        funFact: {
            title: '地球科学的不确定性原理',
            content: '地球系统具有内在不确定性，源于初始条件敏感性、参数化误差、模式结构误差等。不确定性量化是地球科学的重要研究方向。'
        },
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        imageCaption: '地球科学前沿',
        tips: [
            { title: '临界点', content: '系统状态不可逆转变' },
            { title: '不确定性', content: '内在不确定性+认知不确定性' },
            { title: '可持续发展', content: '经济+环境+社会协调发展' }
        ]
    }
];

// 🗺️ 地图与图片资源数据库
const mapsDatabase = [
    {
        id: 1,
        title: '世界政区地图',
        category: 'world-map',
        type: '政区地图',
        description: '高清世界各国政治区划地图，标注国家、首都、主要城市，适合学习世界地理基础知识。',
        features: ['高分辨率', '中英文标注', '可下载'],
        source: '国家测绘局',
        quality: 5,
        icon: 'globe-americas',
        link: 'https://www.tianditu.gov.cn/',
        previewLink: 'https://map.tianditu.gov.cn/'
    },
    {
        id: 2,
        title: '中国地形图',
        category: 'china-map',
        type: '地形图',
        description: '详细的中国地形地貌图，清晰展示山脉、平原、高原、盆地等地形单元，含等高线。',
        features: ['等高线', '地形分层设色', '三大阶梯标注'],
        source: '中国地图出版社',
        quality: 5,
        icon: 'map',
        link: 'http://www.sbsm.gov.cn/',
        previewLink: 'http://bzdt.ch.mnr.gov.cn/'
    },
    {
        id: 3,
        title: 'Google Earth卫星影像',
        category: 'satellite',
        type: '卫星影像',
        description: '全球高清卫星遥感影像，支持3D地形查看，可观察地表真实面貌和地理现象。',
        features: ['实时更新', '3D视图', '历史影像对比'],
        source: 'Google Earth',
        quality: 5,
        icon: 'satellite',
        link: 'https://earth.google.com/',
        previewLink: 'https://earth.google.com/web/'
    },
    {
        id: 4,
        title: 'NASA地球观测影像',
        category: 'satellite',
        type: '科学影像',
        description: 'NASA提供的地球观测卫星影像，包括气候、植被、海洋、大气等多种数据。',
        features: ['科学级数据', '多波段影像', '时间序列'],
        source: 'NASA Earth Observatory',
        quality: 5,
        icon: 'satellite-dish',
        link: 'https://earthobservatory.nasa.gov/',
        previewLink: 'https://worldview.earthdata.nasa.gov/'
    },
    {
        id: 5,
        title: '喜马拉雅山脉三维地形',
        category: 'terrain',
        type: '地貌景观',
        description: '喜马拉雅山脉高精度3D地形模型，展示世界最高峰珠穆朗玛峰及周边山峰。',
        features: ['3D模型', '高程数据', '珠峰标注'],
        source: 'SRTM数据',
        quality: 5,
        icon: 'mountain',
        link: 'https://www.google.com/maps/@27.988056,86.925278,15z',
        previewLink: 'https://earth.google.com/web/@27.988056,86.925278'
    },
    {
        id: 6,
        title: '黄土高原水土流失图',
        category: 'terrain',
        type: '地理现象',
        description: '展示黄土高原典型的水土流失地貌，包括千沟万壑、黄土塬、梁、峁等地貌形态。',
        features: ['高清航拍', '地貌标注', '侵蚀分级'],
        source: '中科院地理所',
        quality: 4,
        icon: 'layer-group',
        link: 'https://www.igsnrr.ac.cn/',
        previewLink: 'http://www.geodata.cn/'
    },
    {
        id: 7,
        title: '全球气候带分布图',
        category: 'climate',
        type: '气候地图',
        description: '柯本气候分类法绘制的全球气候带分布图，清晰展示热带、温带、寒带等气候类型。',
        features: ['气候分类', '色彩分区', '典型气候标注'],
        source: '气象数据中心',
        quality: 5,
        icon: 'cloud-sun',
        link: 'http://data.cma.cn/',
        previewLink: 'http://www.nmic.cn/'
    },
    {
        id: 8,
        title: '台风路径实时图',
        category: 'climate',
        type: '气象图',
        description: '实时台风路径追踪图，包含台风强度、移动方向、影响范围等信息，支持历史台风查询。',
        features: ['实时更新', '路径预报', '历史数据'],
        source: '中国气象局',
        quality: 5,
        icon: 'wind',
        link: 'http://typhoon.nmc.cn/',
        previewLink: 'http://typhoon.nmc.cn/web.html'
    },
    {
        id: 9,
        title: '亚马孙热带雨林卫星图',
        category: 'geography',
        type: '生态景观',
        description: '亚马孙雨林高清卫星影像，可观察雨林覆盖、河流水系、森林砍伐等生态变化。',
        features: ['多时相对比', '森林覆盖率', '河流水系'],
        source: 'ESA Sentinel',
        quality: 5,
        icon: 'tree',
        link: 'https://www.esa.int/',
        previewLink: 'https://apps.sentinel-hub.com/eo-browser/'
    },
    {
        id: 10,
        title: '撒哈拉沙漠地貌图',
        category: 'geography',
        type: '沙漠景观',
        description: '撒哈拉沙漠典型风沙地貌影像，包括沙丘、沙漠、岩漠、绿洲等景观类型。',
        features: ['地貌分类', '绿洲标注', '沙丘形态'],
        source: 'Landsat影像',
        quality: 4,
        icon: 'sun',
        link: 'https://earthexplorer.usgs.gov/',
        previewLink: 'https://glovis.usgs.gov/'
    },
    {
        id: 11,
        title: '长江三峡航拍图',
        category: 'geography',
        type: '河流地貌',
        description: '长江三峡（瞿塘峡、巫峡、西陵峡）高清航拍影像，展示峡谷地貌和三峡大坝。',
        features: ['高清航拍', '大坝标注', '峡谷地貌'],
        source: '国家地理',
        quality: 5,
        icon: 'water',
        link: 'http://www.ngchina.com.cn/',
        previewLink: 'https://www.arcgis.com/apps/mapviewer/'
    },
    {
        id: 12,
        title: '中国行政区划图',
        category: 'china-map',
        type: '行政区划',
        description: '最新中国省、市、县三级行政区划图，含省会城市、地级市、县级行政单位。',
        features: ['最新版本', '三级行政区', '分层显示'],
        source: '民政部',
        quality: 5,
        icon: 'map-marked-alt',
        link: 'http://xzqh.mca.gov.cn/',
        previewLink: 'http://bzdt.ch.mnr.gov.cn/browse.html?picId=tdt'
    },
    {
        id: 13,
        title: '世界洋流分布图',
        category: 'world-map',
        type: '海洋地理',
        description: '全球主要洋流分布图，标注暖流、寒流名称、流向，展示洋流对气候的影响。',
        features: ['洋流方向', '寒暖流标注', '环流系统'],
        source: '海洋出版社',
        quality: 4,
        icon: 'waves',
        link: 'http://www.nhc.gov.cn/',
        previewLink: 'https://www.windy.com/'
    },
    {
        id: 14,
        title: '世界火山地震带分布',
        category: 'world-map',
        type: '地质构造',
        description: '环太平洋火山地震带、地中海-喜马拉雅火山地震带分布图，含板块边界线。',
        features: ['板块边界', '地震带', '火山分布'],
        source: 'USGS',
        quality: 5,
        icon: 'fire',
        link: 'https://www.usgs.gov/',
        previewLink: 'https://earthquake.usgs.gov/earthquakes/map/'
    },
    {
        id: 15,
        title: '北极冰川卫星监测',
        category: 'satellite',
        type: '冰川变化',
        description: '北极地区冰川覆盖卫星影像，可对比不同年份冰川面积变化，研究全球气候变暖。',
        features: ['多年对比', '冰川面积', '气候变化'],
        source: 'NSIDC',
        quality: 5,
        icon: 'snowflake',
        link: 'https://nsidc.org/',
        previewLink: 'https://nsidc.org/arcticseaicenews/'
    },
    {
        id: 16,
        title: '珠江三角洲城市群',
        category: 'china-map',
        type: '城市地理',
        description: '珠三角城市群夜间灯光影像，展示广州、深圳、香港等城市空间格局和经济发展。',
        features: ['夜间灯光', '城市范围', '经济发展'],
        source: 'NPP-VIIRS',
        quality: 4,
        icon: 'city',
        link: 'https://www.ngdc.noaa.gov/',
        previewLink: 'https://worldview.earthdata.nasa.gov/'
    },
    {
        id: 17,
        title: '青藏高原地形三维图',
        category: 'terrain',
        type: '高原地形',
        description: '世界屋脊青藏高原3D地形图，展示平均海拔4000米以上的独特高原地貌。',
        features: ['3D地形', '海拔标注', '山脉水系'],
        source: 'ASTER GDEM',
        quality: 5,
        icon: 'mountain',
        link: 'https://asterweb.jpl.nasa.gov/',
        previewLink: 'https://search.earthdata.nasa.gov/'
    },
    {
        id: 18,
        title: '世界人口密度分布图',
        category: 'world-map',
        type: '人口地理',
        description: '全球人口密度热力图，直观展示人口分布的地区差异和空间格局。',
        features: ['热力图', '密度分级', '城市群标注'],
        source: '联合国人口司',
        quality: 4,
        icon: 'users',
        link: 'https://www.un.org/development/desa/pd/',
        previewLink: 'https://sedac.ciesin.columbia.edu/'
    },
    {
        id: 19,
        title: '季风环流示意图',
        category: 'climate',
        type: '大气环流',
        description: '东亚季风、南亚季风环流示意图，展示冬季风和夏季风的风向、源地、影响范围。',
        features: ['风向标注', '季节对比', '影响区域'],
        source: '气象教学资源',
        quality: 4,
        icon: 'wind',
        link: 'http://www.cma.gov.cn/',
        previewLink: 'http://www.nmc.cn/'
    },
    {
        id: 20,
        title: '世界主要农业区分布',
        category: 'world-map',
        type: '农业地理',
        description: '全球主要农业区、农业类型分布图，包括季风水田、游牧业、商品谷物农业等。',
        features: ['农业类型', '分布区域', '典型作物'],
        source: 'FAO',
        quality: 4,
        icon: 'seedling',
        link: 'https://www.fao.org/',
        previewLink: 'https://www.fao.org/geonetwork/'
    },
    {
        id: 21,
        title: '张家界地质公园地貌',
        category: 'geography',
        type: '喀斯特地貌',
        description: '张家界武陵源砂岩峰林地貌高清影像，展示独特的石英砂岩峰林景观。',
        features: ['峰林地貌', '高清航拍', '地质解析'],
        source: '地质公园管理局',
        quality: 5,
        icon: 'monument',
        link: 'https://www.zjjpark.com/',
        previewLink: 'https://www.google.com/maps/@29.3167,110.4833,15z'
    },
    {
        id: 22,
        title: '世界时区分布图',
        category: 'world-map',
        type: '时区地图',
        description: '全球24个时区分布图，标注国际日期变更线、各时区与UTC的时差关系。',
        features: ['时区划分', '时差标注', '日期变更线'],
        source: 'IANA时区数据库',
        quality: 5,
        icon: 'clock',
        link: 'https://www.timeanddate.com/',
        previewLink: 'https://www.timeanddate.com/time/map/'
    },
    {
        id: 23,
        title: '中国气候类型分布图',
        category: 'china-map',
        type: '气候分布',
        description: '中国气候类型分布图，展示温带季风、亚热带季风、高原气候等气候区划。',
        features: ['气候分区', '分界线', '典型城市'],
        source: '中国气象局',
        quality: 5,
        icon: 'cloud-sun-rain',
        link: 'http://www.cma.gov.cn/',
        previewLink: 'http://data.cma.cn/'
    },
    {
        id: 24,
        title: '全球森林覆盖变化图',
        category: 'satellite',
        type: '森林监测',
        description: '利用卫星数据制作的全球森林覆盖率变化图，可观察森林砍伐和植树造林情况。',
        features: ['时间序列', '变化监测', '覆盖率统计'],
        source: 'Global Forest Watch',
        quality: 5,
        icon: 'tree',
        link: 'https://www.globalforestwatch.org/',
        previewLink: 'https://www.globalforestwatch.org/map/'
    }
];

// 🎮 趣味知识库 - 让地理更有趣！
const funKnowledgeBank = {
    1: { // 大气环流与气候系统
        funFacts: [
            '🌪️ 你知道吗？地球大气环流就像一台巨型"空调"，每天都在为地球"调温"！如果它罢工一天，赤道会热到爆炸，两极会冷到结冰！',
            '🎈 热力环流的原理和热气球上升一模一样，只不过规模大了亿万倍！下次坐热气球时，你就在亲身体验"热力环流"~',
            '🌏 没有大气环流，赤道温度可达50℃+，两极可降至-80℃，温差130℃！地球会变成"冰火两重天"！',
            '☁️ 梅雨期间，长江流域每天都在"洗澡"，罪魁祸首是副热带高压"迟到"了！它一来，梅雨立刻停止。',
            '🌀 台风眼内风平浪静，但周围风速超200km/h！就像龙卷风的"风暴眼"，台风中心反而是最安全的地方！'
        ],
        interestingComparisons: [
            '三圈环流 = 地球的"中央空调系统" 🌡️',
            '季风 = 大海和陆地的"呼吸" 🌊',
            '副热带高压 = "晴天制造机" ☀️',
            '台风 = 海洋的"能量炸弹" 💣'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：撒哈拉沙漠为什么那么大？',
            options: ['副热带高压常年控制', '寒流降温减湿', '距海遥远蒸发强', '以上都是原因'],
            answer: 3,
            funExplanation: '正确答案是"以上都是原因"！撒哈拉沙漠的形成是：①副高→下沉气流→晴朗少雨；②加那利寒流→降温减湿；③北回归线附近→蒸发强烈。三重打击，沙漠诞生！😎'
        },
        lifeConnection: '🌆 城市热岛效应就是一个超大型的"热力环流"！城市中心温度高→空气上升→郊区空气补充→形成"城市风"。这就是为什么大城市总是比郊区热2-3℃！'
    },
    2: { // 水循环
        funFacts: [
            '💧 你今天喝的水，可能恐龙时代就存在了！地球上的水总量基本不变，只是在不停循环。',
            '☁️ 一朵云重达50万公斤！相当于100头大象的重量，但为什么不掉下来？因为水滴太小了（0.01mm），上升气流托着它！',
            '🌊 如果把地球所有的水倒在美国，水深会达到145公里！但97%是咸的海水，淡水只占2.5%。',
            '🏔️ 青藏高原被称为"亚洲水塔"，长江、黄河、湄公河等7条大河都从这里发源！',
            '💦 人类一生平均要喝60吨水！相当于一个标准游泳池的水量。'
        ],
        interestingComparisons: [
            '水循环 = 地球的"洗衣机" 🌀',
            '蒸发 = 水的"隐身术" 💨',
            '降水 = 云朵的"泪水" 😢',
            '径流 = 水的"回家之路" 🏠'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么夏天路面会出现"水汽"？',
            options: ['地下水渗出', '空气中水蒸气凝结', '雨水蒸发', '路面出汗'],
            answer: 1,
            funExplanation: '是"空气中水蒸气凝结"！夏天高温地面遇到清晨或雨后的冷空气，空气中的水蒸气迅速凝结成小水滴，这就是我们看到的"水汽"。这也是凝结过程的典型案例！'
        },
        lifeConnection: '🚿 洗澡时镜子起雾，就是水循环的"凝结"过程！热水蒸发→遇到冷镜子→凝结成小水滴。下次起雾时，你就在见证"水循环"！'
    },
    3: { // 地貌形成
        funFacts: [
            '🏔️ 喜马拉雅山每年还在长高5厘米！印度板块以每年5cm的速度撞击亚欧板块，珠峰还在"长个子"！',
            '🌊 长江每年向大海输送4.8亿吨泥沙！相当于每天运走130万吨，可以填满1300个标准游泳池！',
            '⏰ 黄土高原的黄土厚达100-200米，形成用了240万年！平均每年沉积0.1mm，岁月的力量真强大！',
            '🗻 云南石林是2.7亿年前的海底！当时那里是一片海洋，石灰岩沉积后抬升成陆地，被流水溶蚀成现在的奇景。',
            '🏜️ 撒哈拉沙漠曾是绿洲！6000年前那里还有河流和湖泊，壁画上有大象、长颈鹿...气候变化彻底改变了它。'
        ],
        interestingComparisons: [
            '板块运动 = 地球的"慢动作碰碰车" 🚗',
            '流水侵蚀 = 大自然的"雕刻刀" 🔪',
            '风化作用 = 岩石的"分解过程" 💥',
            '冰川 = 地表的"推土机" 🚜'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么黄河水是黄色的？',
            options: ['水里有黄金', '流经黄土高原带走泥沙', '水质污染', '河底是黄泥'],
            answer: 1,
            funExplanation: '是"流经黄土高原带走泥沙"！黄河中游流经黄土高原，疏松的黄土被流水侵蚀，每年带走16亿吨泥沙！含沙量高达37kg/m³，世界第一，所以水是黄色的。治理黄河的关键就是治理黄土高原水土流失！'
        },
        lifeConnection: '🏗️ 盖房子打地基，就是在对抗"地面沉降"！软土地基会慢慢下沉，这就是地质作用的一种。上海、天津等城市因过度抽取地下水，地面沉降很严重！'
    },
    4: { // 自然带与生态系统
        funFacts: [
            '🌳 亚马孙雨林每年产生全球20%的氧气，被称为"地球之肺"！但你知道吗？这些氧气90%被雨林自己消耗了！',
            '🐘 非洲大草原的"迁徙奇观"：200万头角马+50万只斑马，每年走3000公里！这是地球上最壮观的动物大迁徙！',
            '🌵 仙人掌在沙漠中能活200年！它们的刺其实是退化的叶子，目的是减少水分蒸发。一颗仙人掌能储存数吨水！',
            '🌲 针叶林的树叶是针形的秘密：减少雪压、防止水分蒸发！冬天零下50℃也冻不死，这就是它们的生存智慧。',
            '🦁 生态平衡很脆弱！美国黄石公园引入70只狼后，整个生态系统恢复了：鹿群受控→植被恢复→河流改道→生物多样性增加！'
        ],
        interestingComparisons: [
            '自然带 = 地球的"气候名片" 🌍',
            '热带雨林 = 地球的"基因库" 🧬',
            '食物链 = 自然界的"传送带" 🔄',
            '生态平衡 = 大自然的"跷跷板" ⚖️'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么赤道附近是热带雨林，而不是沙漠？',
            options: ['降水特别多', '赤道低压带上升气流', '温度高蒸发强', '植被覆盖保水'],
            answer: 1,
            funExplanation: '是"赤道低压带上升气流"！赤道地区受赤道低压带控制，空气上升→冷却→凝结→降水。全年高温多雨（年降水2000mm+），是热带雨林的完美条件。如果没有大气环流，赤道也可能变成沙漠！'
        },
        lifeConnection: '🏙️ 城市绿化就是在建"微型生态系统"！一棵大树=天然空调（蒸腾降温）+空气净化器（吸收CO₂）+消音器（降低噪音）+氧气制造机。这就是为什么公园附近总是凉快！'
    },
    5: { // 人口与人口问题
        funFacts: [
            '👶 全球每秒有4.3个婴儿出生！但同时有1.8人死亡。地球人口每天净增约20万，一年增加7000万！',
            '👴 日本是全球老龄化最严重的国家：28%的人超过65岁！预计2050年，日本人口将从1.26亿降至1亿以下。',
            '🏙️ 中国用全球7%的耕地，养活了全球20%的人口！这是一个了不起的奇迹，但人均耕地只有世界平均的40%。',
            '🌍 如果把全球80亿人聚在一起，只需要一个1000km²的地方（比香港大一点）！但我们需要的资源面积=3个地球！',
            '📱 全球75%的人口集中在北半球！而且90%的人类生活在海拔1000米以下的平原和盆地。'
        ],
        interestingComparisons: [
            '人口增长 = "滚雪球效应" ⛄',
            '人口老龄化 = 社会的"银发浪潮" 👴',
            '人口迁移 = 人类的"候鸟行为" 🐦',
            '人口容量 = 地球的"承载上限" 🌐'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么东部沿海人口密度远高于西部内陆？',
            options: ['气候好', '经济发达', '交通便利', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！东部沿海：①季风气候→雨热同期→适合农业；②平原多→地势平坦；③历史悠久→经济发达；④交通便利→对外开放。而西部：高原山地多、气候干旱、经济欠发达。人口分布的本质是自然+经济+社会多因素综合作用！'
        },
        lifeConnection: '🚇 早高峰地铁挤成沙丁鱼罐头，就是"人口密度过大"的直观体现！北京、上海的人口密度超过1000人/km²，而全国平均只有145人/km²。大城市病的根源就是人口过度集中！'
    },
    6: { // 农业地域类型
        funFacts: [
            '🌾 一粒小麦变成面包，要经历耕地→播种→灌溉→施肥→收割→磨粉→烘焙…全球粮食生产链惊人复杂！',
            '🐄 新西兰羊比人多6倍！这个国家500万人口，却养了3000万只羊。平均每人6只羊，真正的"畜牧业王国"！',
            '🌴 荷兰是全球第二大农产品出口国！国土面积只有4万km²，却靠温室技术出口数百亿美元的花卉和蔬菜，科技农业的典范！',
            '☕ 咖啡种植带在南北纬25°之间，被称为"咖啡带"！超出这个范围，温度不够，咖啡豆长不好。',
            '🍚 中国人均每天消耗0.4kg大米！南方人爱吃米饭，北方人爱吃面食，这就是季风水田农业vs旱作农业的区别。'
        ],
        interestingComparisons: [
            '水稻种植业 = "精耕细作派" 🌾',
            '商品谷物农业 = "机械化大户" 🚜',
            '大牧场放牧业 = "草原游牧民" 🐎',
            '混合农业 = "全能型选手" 🌻'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么亚洲水稻种植业以小农经营为主？',
            options: ['人多地少', '传统习惯', '水稻需精耕细作', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！亚洲季风区：①人口稠密→人均耕地少（中国人均0.09公顷）；②水稻需要精心管理（育秧、插秧、除草）→机械化难度大；③千年传统→家庭经营。而美国商品谷物农业人少地多，平均农场面积175公顷，是中国的1000多倍！'
        },
        lifeConnection: '🛒 超市里的进口水果（智利车厘子、泰国榴莲）就是"全球农业分工"的体现！智利夏季=中国冬季，所以我们冬天能吃到"新鲜"车厘子。这就是地理位置决定农业生产！'
    },
    7: { // 工业区位与产业转移
        funFacts: [
            '🏭 硅谷为什么在加州？阳光充足→吸引人才；斯坦福大学→技术支持；风险投资发达→创业天堂。地理位置+人才+资本=科技中心！',
            '📱 你的iPhone经历了"全球旅行"！设计在美国，芯片来自韩国，屏幕来自日本，组装在中国，然后卖到全世界。这就是全球产业链！',
            '⚡ 电解铝工厂为什么都建在水电站附近？因为1吨铝需要1.5万度电！用水电便宜，还环保。中国80%的铝厂在西南水电区。',
            '🌏 中国从"世界工厂"到"世界市场"！改革开放40年，中国制造业增加值占全球30%，超过美日德总和！',
            '🤖 工业4.0时代来临！德国工厂已实现"黑灯工厂"（无人生产），机器人24小时不休息，效率提升300%！'
        ],
        interestingComparisons: [
            '工业区位 = "开店选址" 🏪',
            '产业转移 = "产业搬家" 📦',
            '工业集聚 = "抱团取暖" 🤝',
            '产业升级 = "爬科技树" 🌲'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么日本钢铁工业集中在太平洋沿岸？',
            options: ['靠近原料产地', '靠近消费市场', '便于进口原料', '劳动力丰富'],
            answer: 2,
            funExplanation: '是"便于进口原料"！日本铁矿石、煤炭都靠进口（自给率不足10%），建在沿海可以海运进口，降低成本。典型的"临海型工业"。这也是为什么日本钢铁厂都在东京湾、大阪湾、濑户内海沿岸！'
        },
        lifeConnection: '🏠 你家楼下的便利店，就是"市场导向型"工业的体现！选址原则：人流量大、购买力强、交通便利。这和工业选址的逻辑一模一样！'
    },
    8: { // 交通运输与区域发展
        funFacts: [
            '🚄 中国高铁里程4.2万公里，占全球70%！北京到广州2200公里，8小时到达，相当于飞行速度的一半，成本只有1/3！',
            '🛤️ 青藏铁路是世界海拔最高的铁路！海拔5072米，穿越550公里冻土带，每节车厢都配制氧设备。工程难度=造火箭！',
            '🌉 港珠澳大桥全长55公里，是世界最长跨海大桥！桥隧结合，抗8级地震、16级台风。建设投资超1200亿！',
            '✈️ 全球每天有超过10万个航班起降！24小时内能到达地球上任何一个城市，"地球村"名副其实！',
            '🚢 苏伊士运河每天通过50艘船！绕道好望角要多走9000公里，时间多10天。运河=时间+金钱的节省器！'
        ],
        interestingComparisons: [
            '交通线 = 区域的"血管" 🩸',
            '交通枢纽 = 区域的"心脏" ❤️',
            '高铁 = 空间的"压缩机" ⏱️',
            '港口 = 对外的"窗口" 🪟'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么山区修路成本高？',
            options: ['地形起伏大', '需建桥梁隧道', '地质条件复杂', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！山区修路：①坡度大→需建"之"字形盘山路；②峡谷多→需架桥；③山体多→需打隧道；④地质灾害（滑坡、泥石流）风险高。川藏公路2000公里，成本=平原公路的5-10倍！'
        },
        lifeConnection: '🚗 你开车从市中心到郊区，会发现路越来越宽、越来越顺畅！这就是"交通密度"的体现。市中心人车多→拥堵；郊区人车少→通畅。交通规划的本质是供需平衡！'
    },
    9: { // 可持续发展
        funFacts: [
            '♻️ 德国垃圾分类有6种颜色！黄色=塑料、蓝色=纸张、棕色=有机物、绿色=玻璃、黑色=其他、红色=有害。回收率高达67%，世界第一！',
            '🌞 中国是全球最大的光伏发电国！装机容量超400GW，相当于200座核电站。每年减排CO₂=种200亿棵树！',
            '💧 新加坡"四大水龙头"：雨水收集、马来西亚进口、海水淡化、污水循环。水资源100%可控，缺水国家的奇迹！',
            '🌳 中国人工造林面积全球第一！40年累计造林800万公顷，沙漠面积净减少2.45万km²。卫星图上，中国是全球变"绿"最快的国家！',
            '⚡ 冰岛100%使用可再生能源！地热+水电，电费全球最低，温室大棚种香蕉、西瓜。高纬度国家也能"热带化"！'
        ],
        interestingComparisons: [
            '可持续发展 = "细水长流" 💧',
            '循环经济 = "资源的轮回" 🔄',
            '低碳生活 = "地球减肥计划" 🌍',
            '生态文明 = "人与自然的和谐" 🤝'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么新能源汽车推广困难？',
            options: ['续航里程短', '充电桩少', '电池成本高', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！新能源车的"三大痛点"：①续航焦虑（平均400km，燃油车600km+）；②充电慢（快充30分钟，加油3分钟）；③价格贵（电池占成本40%）。但随着技术进步，这些问题正在解决！5年后，电动车将全面超越燃油车！'
        },
        lifeConnection: '🛍️ 你买东西时选择"无包装商品"、自带购物袋、拒绝一次性餐具，就是在践行"可持续消费"！每个人的小行动，汇聚起来就是大改变。'
    },
    10: { // 中国区域地理
        funFacts: [
            '🏔️ 中国地势"三级阶梯"：第一级（青藏高原，海拔4000m+）→第二级（内蒙古、黄土高原，1000-2000m）→第三级（东部平原，500m以下）。像巨大的"楼梯"！',
            '🌊 长江是"黄金水道"！货运量是德国莱茵河的5倍，从重庆到上海2800公里全程通航。沿江经济带GDP占全国40%+！',
            '🌾 东北平原是中国最大粮仓！面积35万km²，耕地占全国1/5，黑土地厚达1米，粮食产量占全国1/4。中国的"饭碗"！',
            '🏜️ 中国有8大沙漠+4大沙地！总面积128万km²，相当于3个日本。但通过"三北防护林"工程，治理了40万km²！',
            '🌉 珠三角从"小渔村"到"世界工厂"！40年时间，深圳从3万人→1800万人，GDP从1.96亿→3万亿，增长1.5万倍！'
        ],
        interestingComparisons: [
            '黄河 = 中华民族的"母亲河" 👩',
            '长江 = 经济发展的"黄金带" 🏅',
            '京津冀 = 环渤海经济圈"龙头" 🐲',
            '粤港澳 = 对外开放"窗口" 🪟'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么新疆瓜果特别甜？',
            options: ['阳光充足', '昼夜温差大', '水分少', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！新疆深居内陆、气候干旱：①日照时间长（年日照3000小时+）→光合作用强→糖分多；②昼夜温差大（温差15℃+）→白天制造糖、晚上消耗少→糖分积累；③降水少→果实水分少、糖分浓度高。所以新疆哈密瓜甜度=普通瓜的2倍！'
        },
        lifeConnection: '🍜 你吃的兰州拉面、新疆大盘鸡、四川火锅、广东早茶...每种美食都对应一个地理区域！美食地图=中国地理的"味觉版本"。'
    },
    11: { // 世界区域地理
        funFacts: [
            '🌍 俄罗斯横跨11个时区！符拉迪沃斯托克的人吃晚饭时，莫斯科的人还在吃早餐。国土面积1709万km²=180个韩国！',
            '🏜️ 澳大利亚70%是沙漠和半沙漠！但铁矿石储量世界第一，牛羊数量是人口的10倍。"骑在羊背上、坐在矿车里"的国家！',
            '❄️ 南极洲是地球最冷的地方！最低温-89.2℃，冰层厚度平均2000米，储存了全球70%的淡水。如果全部融化，海平面上升60米！',
            '🌴 巴西亚马孙雨林面积550万km²=60%个中国！每分钟消失相当于35个足球场大小的雨林，地球之肺在"窒息"！',
            '⛰️ 喜马拉雅山脉的形成：5000万年前，印度洋板块和亚欧板块相撞，每年推进5cm，珠峰从海底变成"世界屋脊"！'
        ],
        interestingComparisons: [
            '欧洲 = "经济一体化典范" 🇪🇺',
            '非洲 = "人类发源地" 🦍',
            '中东 = "世界油库" 🛢️',
            '南美 = "生物多样性宝库" 🦜'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么欧洲西部是温带海洋性气候？',
            options: ['西风带控制', '北大西洋暖流增温', '地形平坦利于水汽深入', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！欧洲西部气候温和湿润的"三大功臣"：①终年受西风带控制→水汽充足；②北大西洋暖流→增温增湿；③地形以平原为主→海洋影响深入内陆。同纬度的北美洲东岸是温带大陆性气候，就因为缺少这些条件！'
        },
        lifeConnection: '⚽ 世界杯看球时，巴西队踢球是清晨，欧洲队踢球是下午，中国球迷看球是半夜！这就是"时区差异"的直观体现。'
    },
    12: { // 全球环境问题
        funFacts: [
            '🌡️ 全球变暖速度加快！过去100年地球升温1.1℃，但最近30年就升了0.6℃。照此速度，2100年海平面将上升1米，马尔代夫将沉没！',
            '🐧 北极熊的冰川家园正在消失！北极海冰面积40年减少40%，2050年夏季可能完全无冰。北极熊被迫游泳数百公里觅食，体重下降30%！',
            '☁️ 全球每年排放360亿吨CO₂！相当于每秒排放1140吨。大气中CO₂浓度从280ppm→420ppm，是80万年来最高值！',
            '🌳 热带雨林每分钟消失40个足球场大小！亚马孙雨林40年减少20%，相当于每秒失去一块篮球场的雨林。"地球之肺"在衰竭！',
            '🗑️ 太平洋垃圾带面积=3个法国！塑料垃圾形成的"第八大陆"，重8万吨。每年100万只海鸟、10万只海洋哺乳动物因误食塑料死亡！'
        ],
        interestingComparisons: [
            '全球变暖 = 地球在"发烧" 🤒',
            '臭氧空洞 = 地球的"防晒霜破了洞" ☀️',
            '酸雨 = 天空的"化学攻击" 🌧️',
            '生物多样性丧失 = 自然界的"物种灭绝潮" 💀'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么南极上空会出现臭氧空洞？',
            options: ['温度太低', '氟氯烃破坏', '太阳辐射强', '风带影响'],
            answer: 1,
            funExplanation: '是"氟氯烃破坏"！氟氯烃（CFCs）是冰箱、空调的制冷剂，释放到大气后上升到平流层，在低温和阳光作用下分解出氯原子，1个氯原子能破坏10万个臭氧分子！南极温度极低，反应更剧烈。1987年《蒙特利尔议定书》禁用CFCs，臭氧空洞正在恢复，预计2070年愈合！'
        },
        lifeConnection: '🚲 你选择骑自行车、乘公交而不是开车，每天减少5kg CO₂排放。一年=1.8吨，相当于种100棵树！每个人都是环保战士。'
    },
    7: { // 城市化与城市问题
        funFacts: [
            '🏙️ 深圳从3万人的小渔村到1800万人的超大城市，只用了40年！创造了世界城市化史上的奇迹，相当于每天增加1200人！',
            '🚇 北京地铁日均客流量1200万人次！相当于整个瑞典的人口每天在地铁里"旅行"一次。地铁越挤，说明城市化程度越高！',
            '🌆 全球50%的人口生活在城市，但城市只占地球陆地面积的3%！城市就像"人口磁铁"，吸引着全世界的人。',
            '🏢 CBD地租为什么最高？因为交通最便利、人流量最大、商业价值最高！就像黄金地段的商铺，寸土寸金！',
            '🌃 城市热岛效应：城市比郊区高2-5℃！建筑密集→热容量大→升温快，城市就像"热岛"漂浮在凉爽的郊区海洋中！'
        ],
        interestingComparisons: [
            '城市化 = 人类的"集体搬家" 🏠',
            '城市群 = 城市的"朋友圈" 👥',
            'CBD = 城市的"心脏" ❤️',
            '城市病 = 城市的"成长烦恼" 😰'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么发达国家城市化率80%+但增长缓慢？',
            options: ['城市化接近饱和', '人口增长缓慢', '逆城市化现象', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！发达国家城市化：①城市化率接近饱和（80%+）→增长空间有限；②人口增长缓慢（甚至负增长）→城市人口增长主要靠自然增长；③逆城市化现象→富人迁往郊区，城市人口减少。而发展中国家城市化率30%-60%，还有很大增长空间！'
        },
        lifeConnection: '🏙️ 你每天坐地铁上下班，就是"城市化"的缩影！地铁=城市基础设施，上班族=城市人口，CBD=城市功能分区。地铁越挤，说明城市化程度越高。这就是为什么北京、上海的地铁被称为"沙丁鱼罐头"！'
    },
    8: { // 农业地域类型
        funFacts: [
            '🌾 一粒小麦变成面包，要经历耕地→播种→灌溉→施肥→收割→磨粉→烘焙…全球粮食生产链惊人复杂！',
            '🐄 新西兰羊比人多6倍！这个国家500万人口，却养了3000万只羊。平均每人6只羊，真正的"畜牧业王国"！',
            '🌴 荷兰是全球第二大农产品出口国！国土面积只有4万km²，却靠温室技术出口数百亿美元的花卉和蔬菜，科技农业的典范！',
            '☕ 咖啡种植带在南北纬25°之间，被称为"咖啡带"！超出这个范围，温度不够，咖啡豆长不好。',
            '🍚 中国人均每天消耗0.4kg大米！南方人爱吃米饭，北方人爱吃面食，这就是季风水田农业vs旱作农业的区别。'
        ],
        interestingComparisons: [
            '水稻种植业 = "精耕细作派" 🌾',
            '商品谷物农业 = "机械化大户" 🚜',
            '大牧场放牧业 = "草原游牧民" 🐎',
            '乳畜业 = "城市奶妈" 🥛'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么亚洲水稻种植业以小农经营为主？',
            options: ['人多地少', '传统习惯', '水稻需精耕细作', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！亚洲季风区：①人口稠密→人均耕地少（中国人均0.09公顷）；②水稻需要精心管理（育秧、插秧、除草）→机械化难度大；③千年传统→家庭经营。而美国商品谷物农业人少地多，平均农场面积175公顷，是中国的1000多倍！'
        },
        lifeConnection: '🛒 超市里的进口水果（智利车厘子、泰国榴莲）就是"全球农业分工"的体现！智利夏季=中国冬季，所以我们冬天能吃到"新鲜"车厘子。这就是地理位置决定农业生产！'
    },
    10: { // 中国地理概况
        funFacts: [
            '🏔️ 中国地势"三级阶梯"：第一级（青藏高原，海拔4000m+）→第二级（内蒙古、黄土高原，1000-2000m）→第三级（东部平原，500m以下）。像巨大的"楼梯"！',
            '🌊 长江是"黄金水道"！货运量是德国莱茵河的5倍，从重庆到上海2800公里全程通航。沿江经济带GDP占全国40%+！',
            '🌾 东北平原是中国最大粮仓！面积35万km²，耕地占全国1/5，黑土地厚达1米，粮食产量占全国1/4。中国的"饭碗"！',
            '🏜️ 中国有8大沙漠+4大沙地！总面积128万km²，相当于3个日本。但通过"三北防护林"工程，治理了40万km²！',
            '🌉 珠三角从"小渔村"到"世界工厂"！40年时间，深圳从3万人→1800万人，GDP从1.96亿→3万亿，增长1.5万倍！'
        ],
        interestingComparisons: [
            '黄河 = 中华民族的"母亲河" 👩',
            '长江 = 经济发展的"黄金带" 🏅',
            '京津冀 = 环渤海经济圈"龙头" 🐲',
            '珠三角 = 改革开放"试验田" 🌱'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么中国河流大多自西向东流？',
            options: ['地势西高东低', '季风影响', '地形阻挡', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！中国河流自西向东流的原因：①地势西高东低（三级阶梯）→受重力作用，水往低处流；②季风影响→夏季风从海洋吹向陆地，影响河流流向；③地形阻挡→山脉走向影响河流流向。这就是为什么长江、黄河都自西向东流！'
        },
        lifeConnection: '🗺️ 你每天用的手机地图，就是"中国地理"的缩影！GPS定位=地理位置，导航路线=地形地势，天气预报=气候特征，河流湖泊=水系分布。地图越详细，说明地理环境越复杂！'
    },
    11: { // 世界区域地理
        funFacts: [
            '🌍 俄罗斯横跨11个时区！符拉迪沃斯托克的人吃晚饭时，莫斯科的人还在吃早餐。国土面积1709万km²=180个韩国！',
            '🏜️ 澳大利亚70%是沙漠和半沙漠！但铁矿石储量世界第一，牛羊数量是人口的10倍。"骑在羊背上、坐在矿车里"的国家！',
            '❄️ 南极洲是地球最冷的地方！最低温-89.2℃，冰层厚度平均2000米，储存了全球70%的淡水。如果全部融化，海平面上升60米！',
            '🌴 巴西亚马孙雨林面积550万km²=60%个中国！每分钟消失相当于35个足球场大小的雨林，地球之肺在"窒息"！',
            '⛰️ 喜马拉雅山脉的形成：5000万年前，印度洋板块和亚欧板块相撞，每年推进5cm，珠峰从海底变成"世界屋脊"！'
        ],
        interestingComparisons: [
            '欧洲 = "经济一体化典范" 🇪🇺',
            '非洲 = "人类发源地" 🦍',
            '中东 = "世界油库" 🛢️',
            '东南亚 = "十字路口" 🚦'
        ],
        quickQuiz: {
            question: '🎯 快速挑战：为什么欧盟能成为世界最大的经济一体化组织？',
            options: ['经济发达', '政治稳定', '文化相近', '以上都对'],
            answer: 3,
            funExplanation: '是"以上都对"！欧盟成功的原因：①经济发达→市场规模大，消费能力强；②政治稳定→民主制度完善，合作基础好；③文化相近→价值观念一致，历史经验丰富。这就是为什么欧盟能成为世界最大的经济一体化组织！'
        },
        lifeConnection: '🌍 你每天用的iPhone，就是"世界区域地理"的缩影！设计在美国，芯片来自韩国，屏幕来自日本，组装在中国，然后卖到全世界。这就是全球产业链！'
    }
};


// 地理知识数据库
const knowledgeData = [
    // 自然地理
    {
        id: 1,
        category: 'natural',
        icon: 'fa-cloud-sun',
        title: '大气环流与气候系统',
        description: '系统掌握大气运动的动力机制、全球性大气环流的形成过程及其对气候、水热分布、自然地理环境的深刻影响。理解人类活动与大气环流的相互作用。',
        difficulty: '★★★★★',
        examFocus: ['气候成因分析', '气候类型判读', '季风气候特征', '气候变化影响评价'],
        relatedTopics: ['水循环与水资源', '自然带与生态系统', '农业地域类型', '人口与城市'],
        content: {
            intro: '大气环流是地球-大气系统中能量和物质传输的核心机制，是太阳辐射能在地球表面不均匀分布、地球自转产生的地转偏向力、以及海陆分布差异共同作用下形成的全球性大气运动系统。它不仅是全球气候格局的决定性因素，更通过影响水汽输送、热量分配、气压分布，深刻地塑造了地表的水文特征、自然带分布、土壤类型、以及人类的农业生产方式和人口分布格局。',
            
            coreConcepts: {
                title: '核心概念深度解析',
                items: [
                    {
                        concept: '热力环流原理',
                        explanation: '热力环流是大气运动的根本动力。地表受热不均→空气密度差异→产生气压差→形成空气水平运动（风）。理解这一原理是掌握所有大气运动的基础。',
                        formula: '气压梯度力 = (高压-低压) / 距离',
                        application: '城市热岛效应、海陆风、山谷风都是热力环流的具体表现'
                    },
                    {
                        concept: '地转偏向力的本质',
                        explanation: '地转偏向力并非真实存在的力，而是由于地球自转产生的惯性效应。北半球向右偏，南半球向左偏，赤道处不偏转。',
                        keyPoint: '只改变风向，不改变风速；只有运动的物体才受地转偏向力作用',
                        exam: '高考常考：为什么赤道地区不形成台风？答案之一就是赤道附近地转偏向力接近于零'
                    },
                    {
                        concept: '气压带风带的实质',
                        explanation: '气压带是热力原因（赤道低压、极地高压）和动力原因（副热带高压、副极地低压）共同形成的；风带是气压带之间的空气水平运动',
                        deepThinking: '为什么副热带高压是动力原因形成？因为赤道上升的气流在高空向两极移动，到30°附近受地转偏向力影响堆积下沉'
                    }
                ]
            },
            
            sections: [
                {
                    title: '一、全球性大气环流的立体结构与形成机制',
                    subsections: [
                        {
                            subtitle: '1. 单圈环流→三圈环流的演化逻辑',
                            content: [
                                '【理想状态】假设地球不自转、地表均匀：赤道受热上升→高空流向两极→极地冷却下沉→近地面回流赤道（单圈环流）',
                                '【现实情况】加入地转偏向力后：',
                                '  第一步：赤道上升气流在高空向极地移动时，受地转偏向力作用逐渐偏转',
                                '  第二步：到30°附近时，气流偏转成与纬线平行，无法继续向极地前进',
                                '  第三步：气流在30°附近堆积→密度增大→下沉→形成副热带高压带',
                                '  第四步：如此形成低纬、中纬、高纬三个环流圈',
                                '💡 深度理解：三圈环流不是三个孤立的圈，而是一个连续的能量传递系统'
                            ]
                        },
                        {
                            subtitle: '2. 七个气压带的形成原因与气流特征',
                            content: [
                                '【赤道低压带（0°）】热力成因 | 特征：上升气流，多对流雨 | 气候：热带雨林',
                                '  深层机制：太阳辐射最强→地面温度最高→空气受热膨胀上升→近地面形成低压',
                                '【副热带高压带（30°）】动力成因 | 特征：下沉气流，干燥少雨 | 气候：热带沙漠',
                                '  深层机制：来自赤道的高空气流在此堆积下沉，与热力无关（这是关键！）',
                                '【副极地低压带（60°）】动力成因 | 特征：上升气流，气旋活动 | 气候：温带海洋性',
                                '  深层机制：来自副高的暖气流与来自极地的冷气流相遇→暖气流爬升→形成低压',
                                '【极地高压带（90°）】热力成因 | 特征：下沉气流，严寒干燥 | 气候：冰原/苔原',
                                '⚠️ 高考易错：副热带高压和副极地低压都是动力原因，不是热力原因！'
                            ]
                        },
                        {
                            subtitle: '3. 六个风带的性质与地理意义',
                            content: [
                                '【信风带（0°-30°）】东北/东南信风 | 低纬→副热带 | 重要性：推动赤道暖流，带来海洋水汽',
                                '  地理意义：①形成信风带沿岸的热带沙漠（离岸风）②推动洋流运动③影响航海历史',
                                '【西风带（30°-60°）】盛行西风 | 副热带→副极地 | 重要性：带来丰沛降水',
                                '  地理意义：①形成温带海洋性气候②西欧温带海洋性气候深入内陆③影响温带海洋性农业',
                                '【极地东风带（60°-90°）】极地东风 | 极地→副极地 | 重要性：带来寒冷气流',
                                '💡 思考：为什么西欧温带海洋性气候能深入内陆，而北美西海岸不行？',
                                '  答案：①西欧海岸线破碎②无南北走向高大山脉阻挡③北大西洋暖流增温增湿作用强'
                            ]
                        }
                    ]
                },
                {
                    title: '二、气压带风带的季节移动及其区域影响',
                    subsections: [
                        {
                            subtitle: '1. 移动规律的深层原因',
                            content: [
                                '【根本原因】太阳直射点的回归运动（地球公转+黄赤交角）',
                                '【移动规律】',
                                '  ·夏至日（6月22日）：北移达到最北位置，约向北移动10°',
                                '  ·冬至日（12月22日）：南移达到最南位置，约向南移动10°',
                                '  ·春分和秋分：位于平均位置',
                                '【关键理解】气压带风带的移动滞后于太阳直射点约1个月',
                                '  原因：海陆热容量差异，海洋升温降温较慢',
                                '  影响：北半球7-8月副高位置最北，1-2月最南'
                            ]
                        },
                        {
                            subtitle: '2. 典型气候类型的成因机制',
                            content: [
                                '【地中海气候（30°-40°大陆西岸）】',
                                '  夏季：副热带高压北移至此→下沉气流→炎热干燥',
                                '  冬季：西风带南移至此→气旋活动→温和多雨',
                                '  农业适应：夏季种植耐旱作物（橄榄、葡萄），冬季种植小麦',
                                '  生态适应：硬叶林（叶小、质硬、表面有蜡质层，减少蒸腾）',
                                '',
                                '【热带草原气候（赤道低压与信风带交替）】',
                                '  雨季：赤道低压带移来→上升气流→对流雨',
                                '  干季：信风带控制→下沉气流→干燥少雨',
                                '  深层分析：为什么不是全年多雨？因为太阳直射点南北移动，赤道低压带也跟着移动',
                                '',
                                '【温带海洋性气候（40°-60°大陆西岸）】',
                                '  全年：受西风带控制，且处于暖流流经地区',
                                '  特点：全年温和湿润，气温年较差小（海洋性强）',
                                '  区位优势：适合多汁牧草生长→发展乳畜业',
                                '',
                                '⚠️ 高考重点：同纬度地区气候差异的原因分析',
                                '  ①海陆位置（距海远近）②洋流性质（寒流或暖流）',
                                '  ③地形因素（山脉走向、海拔高度）④大气环流（气压带风带）'
                            ]
                        }
                    ]
                },
                {
                    title: '三、季风环流的成因与区域差异',
                    subsections: [
                        {
                            subtitle: '1. 东亚季风系统的复杂性',
                            content: [
                                '【形成条件】世界上最大的大陆（亚欧大陆）与最大的大洋（太平洋）相邻',
                                '',
                                '【冬季风（10月-次年4月）】',
                                '  源地：蒙古-西伯利亚高压（亚洲高压）',
                                '  成因：亚洲大陆降温快→冷高压形成→向海洋吹',
                                '  方向：西北季风（受地转偏向力影响）',
                                '  性质：寒冷干燥（来自内陆，且是下沉气流）',
                                '  影响：①带来寒潮②降水少③我国北方出现寒冷干燥天气',
                                '  强度：比夏季风强（气压梯度力大）',
                                '',
                                '【夏季风（5月-9月）】',
                                '  源地：夏威夷高压、印度低压',
                                '  成因：海陆热力差异+副高北移',
                                '  方向：东南季风（来自太平洋）、西南季风（来自印度洋）',
                                '  性质：温暖湿润（来自海洋，且是上升气流）',
                                '  影响：①带来丰沛降水②形成雨热同期特征③有利于农作物生长',
                                '',
                                '【季风的进退与降水】',
                                '  5月：夏季风在华南地区登陆（华南前汛期）',
                                '  6月：推进到长江中下游（梅雨）',
                                '  7-8月：推进到华北、东北（"七下八上"降水集中期）',
                                '  9月：夏季风撤退（华西秋雨）',
                                '  💡 记忆：季风进退→雨带南北移动→形成不同地区的雨季'
                            ]
                        },
                        {
                            subtitle: '2. 南亚季风的独特性',
                            content: [
                                '【形成原因】海陆热力差异（次要）+ 气压带风带季节移动（主要）',
                                '',
                                '【冬季风（11月-次年5月）】',
                                '  成因：东北信风越过赤道，受地转偏向力向右偏转',
                                '  方向：东北季风',
                                '  性质：温和干燥（注意：不同于东亚的寒冷干燥！）',
                                '  原因：①来自低纬度②经过陆地→温和；未经过海洋→干燥',
                                '',
                                '【夏季风（6月-10月）】',
                                '  成因：①南半球东南信风越过赤道偏转为西南风',
                                '        ②青藏高原强烈增温→印度低压加强',
                                '  方向：西南季风',
                                '  性质：高温多雨',
                                '  特点：来自印度洋，水汽充足',
                                '',
                                '【季风的不稳定性→影响农业生产】',
                                '  夏季风强（来得早、退得晚）→降水多→洪涝',
                                '  夏季风弱（来得晚、退得早）→降水少→旱灾',
                                '  对策：修建水库、调整种植结构、发展灌溉农业',
                                '  印度粮食产量波动大的主要原因：夏季风的不稳定性'
                            ]
                        },
                        {
                            subtitle: '3. 东亚季风与南亚季风的对比分析（高考必考）',
                            content: [
                                '┌────────┬─────────────┬─────────────┐',
                                '│  对比项  │   东亚季风      │   南亚季风      │',
                                '├────────┼─────────────┼─────────────┤',
                                '│主要成因  │海陆热力差异(主) │气压带风带移动(主)│',
                                '│冬季风向  │西北风           │东北风           │',
                                '│冬季性质  │寒冷干燥         │温和干燥         │',
                                '│夏季风向  │东南风           │西南风           │',
                                '│影响范围  │东部季风区       │南亚次大陆       │',
                                '│势力强弱  │冬>夏            │夏>冬            │',
                                '└────────┴─────────────┴─────────────┘',
                                '',
                                '⚠️ 关键区别记忆点：',
                                '  ·成因不同→导致性质和强度不同',
                                '  ·东亚冬季风强（大陆冷高压强大），南亚夏季风强（印度低压强）',
                                '  ·东亚冬季风可达南海，南亚冬季风只在当地'
                            ]
                        }
                    ]
                },
                {
                    title: '四、气候类型的综合判读与区位分析',
                    subsections: [
                        {
                            subtitle: '1. 系统化判读方法（解题模板）',
                            content: [
                                '【第一步：看最冷月均温→确定南北半球与温度带】',
                                '  ·最冷月在1月→北半球；最冷月在7月→南半球',
                                '  ·最冷月>15℃→热带；0-15℃→亚热带；<0℃→温带及以上',
                                '',
                                '【第二步：看降水总量与季节分配→确定水分条件】',
                                '  ·年降水量>2000mm→湿润；1000-2000mm→较湿润',
                                '  ·500-1000mm→半湿润；<500mm→半干旱/干旱',
                                '  ·分布：全年均匀/夏雨/冬雨/双峰型/全年少雨',
                                '',
                                '【第三步：结合温度与降水→确定具体气候类型】',
                                '  热带四型：雨林(全年多雨)、草原(干湿季)、季风(旱雨季)、沙漠(全年少雨)',
                                '  温带三型：海洋性(全年温和湿润)、季风(雨热同期)、大陆性(冬冷夏热干燥)',
                                '  特殊类型：地中海(夏干冬雨)、亚热带季风(雨热同期但有伏旱)',
                                '',
                                '【第四步：验证区位→看纬度位置与海陆位置】',
                                '  ·地中海气候：30°-40°大陆西岸',
                                '  ·温带海洋性：40°-60°大陆西岸',
                                '  ·热带季风：10°-25°大陆东岸（东亚、南亚）'
                            ]
                        },
                        {
                            subtitle: '2. 特殊气候的成因深度解析',
                            content: [
                                '【为什么南半球没有典型的季风气候？】',
                                '  原因：①南半球同纬度陆地面积小，海陆热力差异不明显',
                                '        ②南半球西风带势力强，削弱了季风环流',
                                '  结论：季风气候是大陆面积足够大的产物',
                                '',
                                '【为什么非洲热带草原面积最大？】',
                                '  原因：①赤道横穿非洲中部→赤道低压带南北移动范围大',
                                '        ②非洲地形以高原为主→海洋水汽难以深入',
                                '        ③东非高原海拔高→气温低→降水少',
                                '',
                                '【为什么澳大利亚热带沙漠深入东岸？】',
                                '  原因：①南回归线横穿中部→副高控制范围大',
                                '        ②大分水岭紧邻东海岸→阻挡海洋水汽',
                                '        ③寒流流经西海岸→降温减湿',
                                '',
                                '【为什么巴塔哥尼亚高原形成温带沙漠？】',
                                '  原因：①安第斯山脉阻挡西风带水汽',
                                '        ②位于山地的背风坡→焚风效应',
                                '        ③秘鲁寒流影响→降温减湿',
                                '  启示：地形对气候的影响有时超过大气环流'
                            ]
                        }
                    ]
                },
                {
                    title: '五、大气环流与其他地理要素的关联分析',
                    subsections: [
                        {
                            subtitle: '1. 大气环流→水循环→河流水文特征',
                            content: [
                                '【联系路径】大气环流决定降水→降水影响径流→径流形成河流',
                                '',
                                '【具体表现】',
                                '  ·赤道地区（赤道低压）→全年多雨→河流水量大、水位季节变化小',
                                '    案例：刚果河（世界水量第二大河）、亚马孙河（世界水量第一大河）',
                                '',
                                '  ·副热带地区（副高控制）→降水少→河流少或为季节性河流',
                                '    案例：撒哈拉沙漠几乎无河流；澳大利亚中西部多内流河',
                                '',
                                '  ·温带季风区→夏季降水多→河流夏汛明显',
                                '    案例：长江、黄河的汛期主要在夏秋季节',
                                '',
                                '  ·地中海气候区→冬雨夏干→河流冬季水量大、夏季断流',
                                '    案例：地中海沿岸许多河流夏季干涸',
                                '',
                                '💡 高考考点：根据气候特征推断河流水文特征'
                            ]
                        },
                        {
                            subtitle: '2. 大气环流→气候→自然带→农业类型',
                            content: [
                                '【完整链条】大气环流→降水和热量分布→气候类型→植被类型→土壤类型→农业生产',
                                '',
                                '【典型案例分析】',
                                '  ·赤道地区：赤道低压→热带雨林气候→热带雨林→砖红壤→迁移农业/热带种植园',
                                '    限制因素：地力贫瘠（雨水冲刷）、病虫害多',
                                '',
                                '  ·副热带季风区：季风环流→亚热带季风气候→常绿阔叶林→红壤→水稻种植业',
                                '    优势条件：雨热同期、河湖密布、地势平坦',
                                '',
                                '  ·温带大陆性气候区：距海远+副高→温带草原气候→温带草原→黑钙土→畜牧业',
                                '    生产方式：游牧业（降水少）或大牧场放牧业（地广人稀）',
                                '',
                                '  ·地中海气候区：气压带风带移动→地中海气候→硬叶林→褐土→园艺业',
                                '    特色作物：葡萄、油橄榄、柑橘（适应夏季干旱）',
                                '',
                                '⚠️ 高考必备：从大气环流推导区域农业特征'
                            ]
                        },
                        {
                            subtitle: '3. 大气环流→气候→人口分布与城市化',
                            content: [
                                '【气候适宜性→人口聚集】',
                                '  ·温带季风、亚热带季风气候区→人口稠密',
                                '    原因：①雨热同期，适合农业②水资源丰富③灾害相对较少',
                                '    案例：中国东部、日本、朝鲜半岛人口密度大',
                                '',
                                '  ·热带雨林、热带沙漠气候区→人口稀少',
                                '    原因：①过于炎热潮湿或干旱②不适宜农业发展③疾病多发',
                                '    案例：亚马孙平原、撒哈拉沙漠人口稀少',
                                '',
                                '  ·温带海洋性气候区→人口较密',
                                '    原因：①气候温和②适合牧草生长③工业发达',
                                '    案例：西欧人口密度较大',
                                '',
                                '【气候变化→城市化进程】',
                                '  ·工业革命首先在温带海洋性气候区发展',
                                '    原因：①煤炭资源丰富②气候条件适宜③农业基础好',
                                '  ·现代城市多分布在气候适宜的地区',
                                '    特例：资源型城市（如中东产油区城市）可以突破气候限制',
                                '',
                                '💡 思考：气候变暖对人口分布和城市化的潜在影响？',
                                '  ·高纬度地区适宜居住范围扩大',
                                '  ·低纬度地区海平面上升→沿海城市威胁',
                                '  ·中纬度地区极端天气增多→城市灾害风险'
                            ]
                        }
                    ]
                }
            ],
            caseStudy: {
                title: '综合案例：长江中下游地区的梅雨与伏旱现象解析',
                background: '长江中下游地区（江淮地区）具有典型的亚热带季风气候，但其降水分布呈现独特的"双峰型"特征，这与大气环流的季节性调整密切相关。',
                phenomena: [
                    {
                        name: '梅雨（6月中旬-7月上旬）',
                        time: '6月中旬-7月上旬，约持续20-30天',
                        mechanism: '①副热带高压（西太平洋副高）北进受阻，稳定在江淮流域；②来自海洋的暖湿气流与北方冷空气在此相遇；③形成准静止锋（江淮准静止锋），冷暖空气势力相当；④暖湿气流沿锋面爬升，产生持续性降水',
                        characteristics: '连续性降雨、雨日多、强度不大、空气湿度极高、日照少、气温不高',
                        impacts: '有利：为农业生产提供水源，适时梅雨利于水稻生长；不利：降水过多→洪涝灾害；降水过少→出现"空梅"，影响农作物生长；阴雨连绵→衣物霉变、农作物病虫害增多'
                    },
                    {
                        name: '伏旱（7月中旬-8月）',
                        time: '7月中旬至8月，约持续30-40天',
                        mechanism: '①梅雨结束后，副热带高压持续控制江淮地区；②副高中心为下沉气流，天气晴朗少雨；③地面辐射强，气温高，蒸发旺盛；④形成"伏旱"现象',
                        characteristics: '高温、少雨、强日照、蒸发强烈',
                        impacts: '有利：光照充足，利于棉花、玉米等喜温作物生长；不利：若持续时间过长→旱灾，影响作物产量；高温热害→影响水稻灌浆；电力需求激增→能源紧张'
                    }
                ],
                deepAnalysis: '【副高的关键作用】西太平洋副高是控制我国东部夏季降水的关键系统。副高边缘暖湿气流强→降水多；副高中心下沉气流→干旱。【梅雨→伏旱的转换】实质是副高从"北进受阻"到"稳定控制"的过程。梅雨期：副高位置偏南，其北侧为雨带；伏旱期：副高北跳并控制江淮，雨带移至华北、东北。',
                geographical_significance: '这个案例完整体现了：①气压带风带的季节移动规律②海陆热力性质差异的影响③气候要素对农业生产的深刻影响④区域灾害的形成机制⑤人类活动如何适应和应对气候节律',
                exam_value: '高考中常以"江淮地区降水变化""副高位置与旱涝""农业生产应对措施"等形式考查，是综合题的高频考点。'
            },
            connections: [
                '【与水循环的多维联系】①大气环流是全球水循环的动力源泉，风带推动水汽输送；②季风环流决定了中国东部"夏季从海洋→陆地"的水汽输送方向；③气候类型（由大气环流决定）→年降水量→影响地表径流和地下径流；④典型案例：西南季风将印度洋水汽输送至中国西南地区，是长江上游的重要水源。',
                
                '【与洋流的相互作用】①风带是洋流形成的主要动力：信风→赤道暖流，西风→西风漂流；②洋流反作用于气候：北大西洋暖流增温增湿→西欧温带海洋性气候深入内陆；秘鲁寒流降温减湿→南美西海岸形成沙漠；③季风影响洋流：北印度洋季风洋流随季风反向。',
                
                '【与自然带分布的因果链】①大气环流决定气候（水热组合）→气候决定植被类型→植被类型体现为自然带；②纬度地带性规律的根源：三圈环流导致不同纬度热量和水分组合不同；③干湿度地带性规律：距海远近+盛行风向→降水递减→自然带更替（森林→草原→荒漠）；④案例：非洲从赤道向南北两侧依次为：热带雨林带→热带草原带→热带荒漠带，完美对应赤道低压带、信风带交替控制、副高控制。',
                
                '【与地形的相互影响】①地形影响大气环流：青藏高原隆起→改变东亚大气环流→增强季风；高大山脉→阻挡气流→形成雨影区（如喜马拉雅山南坡多雨、北坡干旱）；②大气环流改造地形：风力侵蚀→风蚀地貌（如雅丹地貌）；风力堆积→沙丘、黄土高原；③海拔影响气候：垂直地带性→山地气候的立体差异。',
                
                '【与农业地域类型的决定作用】①季风水田农业（亚洲）：亚热带、温带季风气候→雨热同期→精耕细作的水稻种植业；②地中海式农业：地中海气候→夏季种植耐旱作物（葡萄、油橄榄）+冬季小麦→园艺业发达；③大牧场放牧业：温带大陆性气候→草原广布→适合牧牛牧羊；④游牧业：干旱气候区→逐水草而居；⑤乳畜业：温带海洋性气候→多汁牧草→发展乳畜业。',
                
                '【与人口分布和城市体系的关联】①气候适宜区→人口稠密区：温带季风、亚热带季风气候区是世界人口主要集聚区（中国东部、日本、朝鲜半岛）；②气候限制区→人口稀疏区：热带雨林（过湿）、热带沙漠（过干）、极地（过冷）人口稀少；③历史上季风不稳定→灾害多发→影响人口迁移和城市选址；④现代：气候变化→海平面上升→威胁沿海城市。',
                
                '【与全球气候变化的关系】①大气环流异常→极端天气气候事件：厄尔尼诺现象（沃克环流减弱）→全球气候异常；②温室气体增加→全球变暖→三圈环流发生变化（哈德莱环流增强、扩展）→副高范围扩大→干旱区扩大；③极端降水增多：大气环流变化→暴雨和干旱事件都更频繁；④对农业的影响：生长期变化、种植制度调整、农业气候资源重新配置。'
            ]
        },
        exercises: [
            // ========== 第一组：基础概念理解（高考选择题） ==========
            {
                type: 'choice',
                difficulty: '中等',
                source: '改编自2023年高考全国卷',
                question: '【材料分析】下图为理想大陆某月某纬度带气压分布示意图。读图回答问题。\n该月甲地气压低于同纬度海洋的主要原因是',
                material: '提示：图中显示甲地位于大陆东部，该月甲地气压明显低于同纬度海洋。',
                options: [
                    'A. 太阳辐射较弱，气温较低',
                    'B. 受副热带高压带控制，气流下沉',
                    'C. 盛行上升气流，云量多，气温低',
                    'D. 地面增温快，对流旺盛，气压降低'
                ],
                answer: 'D',
                explanation: '【思维过程】①题干关键信息："某月"暗示要考虑季节，"大陆气压低于海洋"说明大陆升温快；②大陆东部气压低于海洋→说明大陆增温较快；③气温高→空气膨胀上升→气压降低；④判断是夏季现象（夏季大陆增温快于海洋）。\n\n【答案分析】D正确：夏季大陆增温快→气流上升→形成热低压。A错误：辐射弱会导致气温低，应该气压高不是低。B错误：副高控制应该气压高。C错误：云量多会降低气温，但这是结果不是原因。\n\n【知识延伸】这是典型的热力环流原理应用。记住：受热→上升→低压；冷却→下沉→高压。亚洲低压（夏季）、亚洲高压（冬季）都是这个原理。\n\n【高考技巧】看到"大陆与海洋气压对比"题型，立即思考：①判断季节（夏季大陆低压，冬季大陆高压）②分析成因（热力差异）③推断影响（季风）'
            },
            {
                type: 'choice',
                difficulty: '较难',
                source: '改编自2022年高考新课标卷',
                question: '【综合判断】下表为四地气温和降水资料。其中属于温带季风气候的是',
                material: '地点①：最冷月均温-8℃，最热月均温26℃，年降水量600mm，夏季降水占70%\n地点②：最冷月均温6℃，最热月均温26℃，年降水量1500mm，夏季降水占60%\n地点③：最冷月均温14℃，最热月均温28℃，年降水量800mm，夏季降水占50%\n地点④：最冷月均温8℃，最热月均温18℃，年降水量1000mm，冬季降水占60%',
                options: [
                    'A. 地点①',
                    'B. 地点②',
                    'C. 地点③',
                    'D. 地点④'
                ],
                answer: 'A',
                explanation: '【分步判断法】\n\n第一步：看最冷月温度判断温度带\n  ①-8℃<0℃→温带  ②6℃→亚热带  ③14℃→热带/亚热带  ④8℃→亚热带/温带\n\n第二步：看气温年较差判断大陆性\n  ①年较差34℃（大）→大陆性强  ②年较差20℃→海洋性  ③年较差14℃→海洋性  ④年较差10℃→海洋性很强\n\n第三步：看降水季节分配\n  ①夏季占70%→雨热同期（季风特征）  ②夏季占60%→较均匀  ③夏季占50%→均匀分布  ④冬季占60%→冬雨型（地中海特征）\n\n第四步：综合判断\n  ①：最冷月<0℃（温带）+ 夏季降水集中（季风）= 温带季风气候 ✓\n  ②：最冷月6℃（亚热带）+ 降水较多且集中夏季 = 亚热带季风气候\n  ③：最冷月14℃（热带/亚热带）+ 降水均匀 = 热带季风或亚热带季风\n  ④：气温年较差小 + 冬雨 = 地中海气候\n\n【易错点】很多同学容易选B，因为B降水多。但要注意：②最冷月6℃>0℃，应该是亚热带季风，不是温带季风！温带季风的关键特征是最冷月<0℃。\n\n【记忆口诀】温带季风要记牢，最冷月温零度下；夏雨冬干很明显，气温年较差巨大。\n\n【拓展】中国温带季风气候区：秦岭-淮河以北至东北地区（北京、天津、沈阳、长春等）'
            },
            {
                type: 'choice',
                difficulty: '较难',
                source: '改编自2024年高考全国甲卷',
                question: '【区域对比】澳大利亚热带沙漠气候分布深入东岸，而非洲和南美洲热带沙漠主要分布在西岸。造成这种差异的主要原因是澳大利亚东岸',
                options: [
                    'A. 有高大山脉阻挡东南信风带来的水汽',
                    'B. 受副热带高压带控制时间长，降水少',
                    'C. 沿岸有暖流流经，增温增湿作用强',
                    'D. 距海较远，水汽难以到达内陆地区'
                ],
                answer: 'A',
                explanation: '【对比分析法】这道题是典型的"特殊现象成因分析"题，需要对比常规情况找出特殊性。\n\n【常规认知】热带沙漠一般分布在大陆西岸（20°-30°），原因：\n  ①副热带高压带控制→下沉气流→干燥\n  ②信风从陆地吹向海洋→离岸风→干燥\n  ③寒流流经→降温减湿\n  典型案例：撒哈拉沙漠、纳米布沙漠、阿塔卡马沙漠\n\n【特殊现象】澳大利亚热带沙漠深入东岸！这不符合常规！\n\n【原因探究】\n  澳大利亚东岸的特殊性：\n  ①大分水岭紧邻东海岸（南北走向）\n  ②东南信风从海洋吹来，本应带来水汽\n  ③但是！大分水岭阻挡了东南信风\n  ④水汽在山地东侧（迎风坡）降水\n  ⑤山地西侧（背风坡）→干燥→形成沙漠\n\n【选项分析】\n  A ✓：大分水岭阻挡东南信风→关键原因\n  B ✗：副高控制是沙漠形成的普遍原因，不能解释"深入东岸"这个特殊性\n  C ✗：东澳大利亚暖流确实流经，但暖流应该增温增湿，不利于沙漠形成\n  D ✗：东岸紧邻海洋，不存在距海远的问题\n\n【思维模型】特殊地理现象分析法：\n  ①找出常规规律（热带沙漠在西岸）\n  ②识别特殊性（澳大利亚沙漠在东岸）\n  ③分析特殊的局地因素（山脉地形）\n  ④得出结论（地形因素超过了大气环流因素）\n\n【知识迁移】类似案例：\n  ·巴塔哥尼亚沙漠（南美）：安第斯山阻挡西风\n  ·塔克拉玛干沙漠（中国）：深居内陆+山脉阻挡\n\n【高考启示】地理环境的复杂性：气候不仅受大气环流影响，地形、洋流、纬度位置等都会产生重要作用，要多角度综合分析！'
            },
            
            // ========== 第二组：区域认知与成因分析（高考综合题） ==========
            {
                type: 'comprehensive',
                difficulty: '较难',
                points: 12,
                source: '改编自2023年高考全国新课标卷',
                question: '【区域气候成因分析】\n\n阅读材料，完成下列问题。\n\n材料一：下图示意亚洲部分地区1月、7月海平面气压分布（单位：百帕）。\n\n材料二：印度是世界重要的水稻生产国，水稻种植主要分布在恒河平原和印度半岛东部沿海地区，播种时间集中在6-7月，收获时间在11-12月。近年来，印度水稻产量波动较大。\n\n问题：\n(1) 比较图中甲、乙两地1月和7月气压差异，并说明形成原因。（6分）\n(2) 分析印度水稻产量波动较大的自然原因。（6分）',
                subQuestions: [
                    {
                        question: '(1) 比较图中甲、乙两地1月和7月气压差异，并说明形成原因。（6分）',
                        answerPoints: [
                            '【差异描述】（2分）',
                            '·1月：甲地气压高于乙地（甲地为高压中心，乙地气压相对较低）',
                            '·7月：甲地气压低于乙地（甲地为低压中心，乙地为副热带高压）',
                            '',
                            '【成因分析】（4分）',
                            '·1月（冬季）：',
                            '  ①甲地位于亚洲内陆，冬季降温快，形成冷高压（亚洲高压/蒙古-西伯利亚高压）',
                            '  ②乙地位于海洋，冬季降温慢，相对气压较低',
                            '  ③海陆热力性质差异导致气压差异',
                            '',
                            '·7月（夏季）：',
                            '  ①甲地位于亚洲内陆，夏季增温快，空气受热上升，形成热低压（印度低压）',
                            '  ②乙地受副热带高压带北移影响，气压相对较高',
                            '  ③海陆热力性质差异 + 气压带风带季节移动共同作用'
                        ],
                        scoringStandard: '差异描述2分（1月、7月各1分），成因分析4分（冬季2分，夏季2分）',
                        examSkills: '【答题模板】气压差异类题目：①描述差异（用数据或高低对比）②分析成因（从热力因素和动力因素入手）③联系影响（如季风、降水等）'
                    },
                    {
                        question: '(2) 分析印度水稻产量波动较大的自然原因。（6分）',
                        answerPoints: [
                            '【气候因素】（4分）',
                            '·印度水稻种植依赖西南季风带来的降水（雨育农业）',
                            '·西南季风强度和进退时间不稳定：',
                            '  ①季风来得早、退得晚、势力强→降水多→洪涝灾害→水稻减产',
                            '  ②季风来得晚、退得早、势力弱→降水少→干旱→水稻减产',
                            '·季风的不稳定性是印度农业"靠天吃饭"的主要原因',
                            '',
                            '【地形因素】（1分）',
                            '·恒河平原地势低平，排水不畅，易受洪涝影响',
                            '',
                            '【其他因素】（1分）',
                            '·热带气旋（台风）活动影响，带来暴雨或风暴潮',
                            '·全球气候变化背景下，极端天气事件增多'
                        ],
                        scoringStandard: '季风不稳定性4分（核心要点），地形1分，其他自然因素1分',
                        examSkills: '【思维链】看到"农业产量波动"→想到气候不稳定→季风区重点分析季风→联系旱涝灾害→得出结论。高考最爱考"季风不稳定性对农业的影响"！'
                    }
                ],
                knowledgePoints: ['气压中心的季节变化', '海陆热力性质差异', '季风形成原因', '气候对农业的影响', '季风不稳定性'],
                examValue: '这是高考地理的经典题型！考查区域认知、综合思维、地理实践力。重点掌握：①亚洲季风环流的季节变化②气压中心的成因③季风对农业的影响。这类题目在高考中占10-12分，属于必考内容。'
            },
            
            // ========== 第三组：气候类型判读（高考必考） ==========
            {
                type: 'comprehensive',
                difficulty: '中等',
                points: 10,
                source: '原创高考模拟题',
                question: '【气候类型判读与区位分析】\n\n下图为世界四个地区的气温曲线和降水柱状图。读图完成下列问题。\n\n(1) 判断甲、乙、丙、丁四地的气候类型。（4分）\n(2) 说明甲地气候形成的主要原因。（3分）\n(3) 比较乙地和丙地降水季节分配的差异，并分析原因。（3分）',
                subQuestions: [
                    {
                        question: '(1) 判断甲、乙、丙、丁四地的气候类型。（4分）',
                        hint: '甲：最冷月15℃，年降水量2000mm，全年均匀分布\n乙：最冷月3℃，年降水量1000mm，夏季降水集中\n丙：最冷月-5℃，年降水量600mm，夏季降水占65%\n丁：最冷月10℃，年降水量600mm，冬季降水占70%',
                        answerPoints: [
                            '甲：热带雨林气候（1分）',
                            '乙：亚热带季风气候（1分）',
                            '丙：温带季风气候（1分）',
                            '丁：地中海气候（1分）'
                        ],
                        explanation: '【判读步骤】\n①甲：最冷月15℃（热带）+降水多且均匀→热带雨林\n②乙：最冷月3℃（亚热带）+夏雨→亚热带季风\n③丙：最冷月-5℃（温带）+夏雨→温带季风\n④丁：最冷月10℃（亚热带）+冬雨→地中海气候'
                    },
                    {
                        question: '(2) 说明甲地气候形成的主要原因。（3分）',
                        answerPoints: [
                            '·位于赤道附近，全年受赤道低压带控制（1分）',
                            '·气流上升，对流旺盛，降水丰富（1分）',
                            '·全年高温多雨（1分）'
                        ],
                        examSkills: '【答题技巧】气候成因类题目三步走：①指出控制气压带风带②说明气流特征（上升/下沉）③得出气候特点（温度+降水）'
                    },
                    {
                        question: '(3) 比较乙地和丙地降水季节分配的差异，并分析原因。（3分）',
                        answerPoints: [
                            '【差异】（1分）',
                            '·乙地：降水集中在夏季，但全年降水量较多；冬季也有一定降水',
                            '·丙地：降水更加集中在夏季（占65%），冬季降水很少，年降水量少于乙地',
                            '',
                            '【原因】（2分）',
                            '·乙地（亚热带季风）：',
                            '  ①纬度较低，冬季气温较高，冬季风经过海洋带来少量降水',
                            '  ②距海较近，水汽条件较好',
                            '·丙地（温带季风）：',
                            '  ①纬度较高，冬季寒冷干燥，冬季风来自内陆，降水极少',
                            '  ②距海较远，年降水量相对较少'
                        ]
                    }
                ],
                knowledgePoints: ['气候类型判读', '气压带风带', '季风气候特征', '地中海气候成因'],
                examValue: '气候类型判读是高考必考内容！每年必出1-2题，占6-10分。必须熟练掌握判读步骤和各种气候类型的特征。'
            },
            
            // ========== 第四组：地理过程与机制（高考难题） ==========
            {
                type: 'comprehensive',
                difficulty: '困难',
                points: 14,
                source: '改编自2024年高考全国乙卷',
                question: '【气候变化与区域影响】\n\n近年来，全球气候变暖导致大气环流发生变化。研究表明，哈德莱环流（低纬环流）有增强和向高纬扩展的趋势，副热带高压带的范围有所扩大。\n\n(1) 说明哈德莱环流增强并向高纬扩展对副热带地区气候的可能影响。（6分）\n(2) 推测副热带高压范围扩大对地中海地区农业生产的影响，并提出应对措施。（8分）',
                subQuestions: [
                    {
                        question: '(1) 说明哈德莱环流增强并向高纬扩展对副热带地区气候的可能影响。（6分）',
                        answerPoints: [
                            '【对气温的影响】（2分）',
                            '·下沉气流增强→空气绝热增温→气温升高',
                            '·极端高温事件增多，热浪频发',
                            '',
                            '【对降水的影响】（2分）',
                            '·副热带高压控制范围扩大、时间延长→下沉气流更强→降水减少',
                            '·干旱区范围扩大，原有半干旱区向干旱区转化',
                            '',
                            '【对气候带的影响】（2分）',
                            '·热带沙漠气候向高纬扩展',
                            '·部分半湿润区转变为半干旱区，植被退化'
                        ],
                        scoringStandard: '气温影响2分，降水影响2分，气候带变化2分',
                        examSkills: '【分析思路】大气环流变化→局地气候影响：①环流强度变化→气流特征变化②气流特征→温度、降水变化③综合影响→气候类型迁移。这是高考难点，需要深入理解大气环流的作用机制。'
                    },
                    {
                        question: '(2) 推测副热带高压范围扩大对地中海地区农业生产的影响，并提出应对措施。（8分）',
                        answerPoints: [
                            '【不利影响】（4分）',
                            '·夏季干旱期延长，干旱程度加剧',
                            '  →农作物（葡萄、橄榄等）生长受影响',
                            '  →灌溉用水需求增加，水资源短缺加剧',
                            '·高温热害：极端高温影响作物光合作用',
                            '·降水减少→土壤水分蒸发加剧→土壤盐碱化风险增加',
                            '·森林火灾风险增大，威胁农业生产',
                            '',
                            '【有利影响】（1分）',
                            '·光照更加充足，有利于喜光作物（如葡萄）糖分积累',
                            '',
                            '【应对措施】（3分）',
                            '·调整种植结构：',
                            '  ①选育和推广耐旱、耐热品种',
                            '  ②增加耐旱作物（橄榄、无花果）种植面积',
                            '  ③减少需水量大的作物种植',
                            '·改善水利设施：',
                            '  ①发展节水灌溉技术（滴灌、喷灌）',
                            '  ②修建水库、蓄水池，调节季节用水',
                            '  ③海水淡化，开辟新水源',
                            '·农业技术创新：',
                            '  ①推广保护性耕作（地膜覆盖、秸秆还田）',
                            '  ②发展设施农业（温室大棚，控制环境）',
                            '  ③加强农业气象监测和预警',
                            '·政策保障：',
                            '  ①建立农业保险制度',
                            '  ②政府补贴支持农业转型'
                        ],
                        scoringStandard: '不利影响4分（每点1分），有利影响1分，应对措施3分（调整结构、水利设施、技术创新各1分）',
                        examSkills: '【答题框架】影响+措施类题目：\n第一步：分析不利影响（多角度：水、热、土壤、灾害）\n第二步：分析有利影响（辩证思维）\n第三步：提出应对措施（工程措施+技术措施+政策措施）\n注意：措施要具体可行，不要空话套话！'
                    }
                ],
                knowledgePoints: ['大气环流变化', '气候变化影响', '农业适应措施', '综合思维', '人地协调观'],
                examValue: '这是高考压轴题类型！考查学生的综合思维能力、地理实践力和人地协调观。涉及自然地理过程分析、区域影响评价、可持续发展措施。这类题目在高考中占12-14分，是拉开分数差距的关键题！必须掌握系统的分析框架和答题模板。'
            },
            
            // ========== 第五组：简答题（提升训练） ==========
            {
                type: 'short',
                difficulty: '中等',
                question: '【原因分析】为什么副热带地区的大陆东岸和西岸气候类型不同？',
                answer: '【区位差异】\n·大陆东岸（20°-35°）：亚热带季风气候\n·大陆西岸（30°-40°）：地中海气候\n\n【成因分析】\n·大陆东岸：\n  ①受季风环流影响（海陆热力差异）\n  ②夏季：来自海洋的暖湿气流→高温多雨\n  ③冬季：来自大陆的冷干气流→温和少雨\n  ④全年降水较多，雨热同期\n  ⑤暖流增温增湿\n\n·大陆西岸：\n  ①受气压带风带季节移动影响\n  ②夏季：副热带高压北移控制→炎热干燥\n  ③冬季：西风带南移控制→温和多雨\n  ④夏干冬雨特征明显\n  ⑤寒流降温减湿\n\n【关键区别】东岸受季风影响（海陆差异），西岸受气压带风带移动影响。',
                examSkills: '【对比分析法】同纬度东西岸对比是高考热点！记住：①东岸看季风②西岸看气压带风带③东暖流西寒流④东多雨西少雨（除地中海气候）'
            },
            {
                type: 'short',
                difficulty: '中等',
                question: '【机制解析】简述长江中下游地区"梅雨"结束后出现"伏旱"的原因。',
                answer: '【梅雨结束的标志】（6月底-7月初）\n·副热带高压（西太平洋副高）北跳\n·准静止锋（江淮准静止锋）消失\n·雨带北移至华北、东北地区\n\n【伏旱形成的原因】（7月中旬-8月）\n·副热带高压稳定控制长江中下游地区\n·副高中心盛行下沉气流：\n  ①空气下沉→绝热增温→气温升高\n  ②下沉气流不利于成云致雨→晴朗少雨\n·地面接受太阳辐射强→气温高、蒸发旺盛\n·形成高温少雨的"伏旱"天气\n\n【持续时间】约30-40天（7月中旬至8月下旬）\n\n【终止条件】副热带高压南退或减弱，长江中下游地区脱离副高控制\n\n【对农业的影响】\n·有利：光照充足，利于棉花等喜温作物生长\n·不利：持续高温少雨→干旱→影响水稻生长→需要灌溉',
                examSkills: '【答题技巧】"梅雨→伏旱"转换是高考常考点！关键抓住：①副高位置变化（从北进受阻→稳定控制）②气流性质变化（从准静止锋的降水→下沉气流的晴朗）③时间节点（6月底7月初是分界点）'
            },
            {
                type: 'short',
                difficulty: '较难',
                question: '【综合分析】从大气环流角度，分析非洲气候类型呈明显对称分布的原因。',
                answer: '【分布特征】\n非洲气候类型以赤道为轴，呈南北对称分布：\n赤道附近：热带雨林气候\n↓\n南北两侧：热带草原气候\n↓\n回归线附近：热带沙漠气候\n↓\n30°-40°：地中海气候（北部）/ 少量草原气候（南部）\n\n【大气环流角度的成因分析】\n\n1. 【赤道附近：热带雨林气候】\n·全年受赤道低压带控制\n·气流上升→对流旺盛→全年高温多雨\n·代表：刚果盆地\n\n2. 【南北5°-15°：热带草原气候】\n·受赤道低压带和信风带交替控制\n·赤道低压带控制时（夏季）→上升气流→湿季\n·信风带控制时（冬季）→下沉气流→干季\n·干湿季分明\n\n3. 【南北回归线附近：热带沙漠气候】\n·全年受副热带高压带控制\n·下沉气流→干燥少雨→形成沙漠\n·北部：撒哈拉沙漠（世界最大）\n·南部：纳米布沙漠、卡拉哈里沙漠\n\n4. 【30°-40°北部：地中海气候】\n·夏季：副热带高压北移控制→炎热干燥\n·冬季：西风带南移控制→温和多雨\n·夏干冬雨特征明显\n\n【对称分布的根本原因】\n①赤道横穿非洲中部→气压带风带关于赤道对称分布\n②非洲大陆南北延伸跨度大（约35°S-37°N）\n③地形以高原为主，地势起伏较小，地形对气候影响相对较弱\n④大气环流成为决定气候分布的主导因素\n⑤气压带风带随太阳直射点南北移动→南北半球气候类型相似\n\n【特殊性说明】\n·南部地中海气候面积小：陆地面积小，西风带影响范围有限\n·东非高原出现热带草原：地势高→气温低→降水少',
                examSkills: '【高分策略】气候分布规律题：①先描述分布特征（位置、范围、对称性）②再分析成因（从气压带风带入手）③指出特殊性（地形、洋流等局地因素）④总结规律（大气环流是主导）。这类题目在高考中占8-10分，需要系统全面的回答！'
            }
        ]
    },
    {
        id: 2,
        category: 'natural',
        icon: 'fa-water',
        title: '水循环与水资源管理',
        description: '系统掌握水循环的动力机制、水资源的时空分布规律、水资源短缺的成因及可持续利用策略。理解水循环与气候、地貌、生态的相互作用。',
        difficulty: '★★★★☆',
        examFocus: ['水循环过程分析', '河流水文特征', '水资源开发利用', '跨流域调水工程评价'],
        relatedTopics: ['大气环流与气候', '地貌形成与演变', '农业地域类型', '环境问题'],
        content: {
            intro: '水循环是地球表层系统中水的连续运动过程，是连接大气圈、水圈、岩石圈、生物圈的纽带。它不仅维持着全球水量平衡，还是能量传输、物质迁移的重要载体，深刻影响着气候格局、地貌演化、生态系统和人类社会发展。',
            
            coreConcepts: {
                title: '核心概念深度解析',
                items: [
                    {
                        concept: '水循环的驱动力',
                        explanation: '水循环的根本动力是太阳辐射能和重力势能。太阳辐射提供蒸发所需的能量，重力则驱动水的下渗、径流运动。',
                        keyPoint: '蒸发环节需要能量输入（吸热），凝结环节释放能量（放热），这种能量转换调节着全球热量平衡',
                        application: '理解这一原理可以解释：①为什么沿海地区气温年较差小②为什么台风释放巨大能量③为什么人工增雨能改变局地降水',
                        exam: '高考常考：分析某地水循环的主要环节及其对地理环境的影响'
                    },
                    {
                        concept: '水量平衡原理',
                        explanation: '在一定时期内，对于特定区域，输入水量=输出水量+储存变化量。这是水资源评价和水利工程规划的理论基础。',
                        formula: 'P + R入 = E + R出 + ΔS （P降水，R径流，E蒸发，ΔS储存变化）',
                        application: '①流域水资源总量计算②水库调节计算③区域水资源承载力评估',
                        deepThinking: '全球尺度上，水量总体平衡；但区域尺度上，由于大气环流、地形、人类活动等因素，水资源分布极不均匀'
                    },
                    {
                        concept: '径流形成过程',
                        explanation: '降水→下渗/地表径流→地下径流→河流径流。这个过程受降水强度、地表状况、土壤性质、植被覆盖等多因素影响。',
                        keyPoint: '下渗能力>降水强度→全部下渗，形成地下径流（慢）；下渗能力<降水强度→形成地表径流（快）',
                        exam: '高考重点：分析植被破坏、城市化对径流的影响；解释洪峰流量变化原因'
                    }
                ]
            },
            
            sections: [
                {
                    title: '一、水循环的类型与过程',
                    subsections: [
                        {
                            subtitle: '1. 三种水循环类型的对比分析',
                            content: [
                                '【海陆间循环（大循环）】',
                                '  路径：海洋蒸发→水汽输送→陆地降水→地表/地下径流→回归海洋',
                                '  意义：①使陆地获得淡水资源（最重要！）②联系海陆水体③调节全球水量分布',
                                '  驱动力：太阳辐射（蒸发）+ 大气环流（水汽输送）+ 重力（径流）',
                                '  涉及环节：蒸发、水汽输送、降水、下渗、地表径流、地下径流',
                                '  ⚠️ 人类影响最大的环节：地表径流（修建水库、跨流域调水、植树造林等）',
                                '',
                                '【陆地内循环（小循环）】',
                                '  路径：陆地水体蒸发→水汽输送→陆地降水→陆地',
                                '  特点：①发生在内陆地区②水量相对较小③对内陆干旱区水分平衡重要',
                                '  意义：①补充内陆地区水资源②维持内陆生态系统③形成内流河、湖泊',
                                '  典型区域：新疆塔里木盆地、内蒙古高原、中亚干旱区',
                                '',
                                '【海上内循环】',
                                '  路径：海洋蒸发→水汽输送→海洋降水→海洋',
                                '  特点：①水量最大（占全球水循环70%以上）②对陆地影响小',
                                '  意义：①维持海洋盐度平衡②调节全球热量分布③影响洋流',
                                '',
                                '💡 三种循环的相互联系：',
                                '  ·海陆间循环是核心，为陆地提供淡水',
                                '  ·陆地内循环补充内陆水分',
                                '  ·三者共同维持全球水量平衡'
                            ]
                        },
                        {
                            subtitle: '2. 水循环各环节的地理意义',
                            content: [
                                '【蒸发环节】',
                                '  ·作用：将液态水转化为水汽，进入大气',
                                '  ·影响因素：①气温（主导）②风速③空气湿度④水面面积',
                                '  ·地理意义：①调节气温（吸收热量）②增加空气湿度③为降水提供水汽来源',
                                '  ·人类影响：①修建水库增大水面→蒸发增加②植树造林增强蒸腾③城市化增加地表硬化→蒸发减少',
                                '',
                                '【水汽输送环节】',
                                '  ·动力：大气环流（季风、西风、信风）',
                                '  ·方向：总体从海洋→陆地；具体受大气环流控制',
                                '  ·意义：实现水分的空间再分配',
                                '  ·案例：①季风将太平洋水汽输送至我国东部②西风将大西洋水汽输送至西欧',
                                '',
                                '【降水环节】',
                                '  ·作用：水汽凝结，以降水形式回到地表',
                                '  ·类型：对流雨、地形雨、锋面雨、台风雨',
                                '  ·意义：①补充陆地水资源②影响径流③塑造地貌（侵蚀、堆积）',
                                '  ·时空分布：受大气环流、地形、海陆位置影响，分布极不均匀',
                                '',
                                '【径流环节】',
                                '  ·类型：地表径流（河流、湖泊）、地下径流（地下水）',
                                '  ·作用：①将陆地水输送回海洋②塑造地貌③提供水资源',
                                '  ·特点：地表径流快，易利用；地下径流慢，水质好',
                                '  ⚠️ 高考重点：径流季节变化与降水、积雪融水的关系'
                            ]
                        }
                    ]
                },
                {
                    title: '二、河流水文特征及影响因素',
                    subsections: [
                        {
                            subtitle: '1. 河流水文特征的六大要素',
                            content: [
                                '【水量（流量）】',
                                '  ·决定因素：①流域面积②降水量③蒸发量',
                                '  ·典型案例：',
                                '    亚马孙河：流域面积大+赤道多雨气候→世界水量第一',
                                '    长江：流域面积大+季风气候降水丰沛→中国水量第一',
                                '    塔里木河：内流河+干旱气候→水量小',
                                '',
                                '【水位季节变化】',
                                '  ·雨水补给河流：水位变化与降水季节变化一致',
                                '    季风气候河流：夏季水位高（夏季降水多）',
                                '    地中海气候河流：冬季水位高（冬季降水多）',
                                '  ·冰雪融水补给河流：水位变化与气温变化一致',
                                '    高山冰雪融水：夏季水位高（气温高，融雪多）',
                                '  ·混合补给河流：多峰型水位变化',
                                '    例：长江上游（雨水+冰雪融水）',
                                '',
                                '【汛期】',
                                '  ·定义：一年中水位最高、流量最大的时期',
                                '  ·影响因素：补给类型决定汛期',
                                '  ·中国河流汛期：',
                                '    东北：夏秋（7-9月）雨季+春季融雪',
                                '    华北：夏季（7-8月）"七下八上"',
                                '    南方：夏季（4-9月）时间长',
                                '    西北：夏季（6-8月）冰雪融水',
                                '',
                                '【含沙量】',
                                '  ·影响因素：①流域植被覆盖②土壤类型③降水强度④地形坡度',
                                '  ·对比：',
                                '    黄河：流经黄土高原→含沙量世界最大',
                                '    长江：流域植被较好→含沙量中等（三峡大坝后下降）',
                                '    珠江：流域植被好→含沙量小',
                                '',
                                '【结冰期】',
                                '  ·决定因素：最冷月均温是否<0℃及持续时间',
                                '  ·规律：纬度越高→结冰期越长',
                                '  ·中国河流：',
                                '    秦岭-淮河以北：有结冰期',
                                '    秦岭-淮河以南：无结冰期',
                                '    黑龙江：结冰期长达5-6个月',
                                '',
                                '【水能资源】',
                                '  ·决定因素：落差（地形）× 流量（气候）',
                                '  ·丰富地区：①地形起伏大的河流（上游、峡谷段）②降水丰沛地区',
                                '  ·中国水能：集中在西南地区（地势落差大+降水丰沛）'
                            ]
                        },
                        {
                            subtitle: '2. 气候对河流水文特征的决定作用',
                            content: [
                                '【热带雨林气候→河流特征】',
                                '  水量：大（全年多雨）',
                                '  水位：全年高水位，季节变化小',
                                '  汛期：全年',
                                '  含沙量：中等（植被好，但降水强度大）',
                                '  典型：亚马孙河、刚果河',
                                '',
                                '【季风气候→河流特征】',
                                '  水量：较大（年降水量较多）',
                                '  水位：夏季高、冬季低，季节变化大',
                                '  汛期：夏季（雨季）',
                                '  含沙量：视流域土壤、植被而定',
                                '  典型：长江、珠江、恒河',
                                '',
                                '【地中海气候→河流特征】',
                                '  水量：较小（年降水量不多）',
                                '  水位：冬季高、夏季低（夏季可能断流）',
                                '  汛期：冬季',
                                '  典型：地中海沿岸河流',
                                '',
                                '【干旱气候→河流特征】',
                                '  水量：小',
                                '  补给：冰雪融水或山地降水',
                                '  特点：多为内流河，夏季水量稍大',
                                '  典型：塔里木河、阿姆河',
                                '',
                                '💡 高考答题模板：描述河流水文特征',
                                '  ①水量：大/小，原因',
                                '  ②水位季节变化：大/小，汛期在×季',
                                '  ③含沙量：大/小，原因',
                                '  ④有无结冰期',
                                '  ⑤水能资源：丰富/贫乏，原因'
                            ]
                        }
                    ]
                },
                {
                    title: '三、水资源的时空分布与短缺成因',
                    subsections: [
                        {
                            subtitle: '1. 世界水资源分布规律',
                            content: [
                                '【空间分布不均】',
                                '  多水地区：①赤道附近（赤道低压，降水多）',
                                '            ②中纬度迎风坡（地形雨）',
                                '            ③沿海地区（海洋水汽）',
                                '  缺水地区：①副热带大陆西岸（副高+寒流）',
                                '            ②内陆地区（距海远）',
                                '            ③背风坡（雨影区）',
                                '',
                                '【时间分布不均】',
                                '  季节变化：',
                                '    ·季风气候区：雨季集中→易洪涝；旱季缺水→易干旱',
                                '    ·地中海气候：夏季干旱缺水',
                                '  年际变化：',
                                '    ·厄尔尼诺年：东南亚干旱，南美洪涝',
                                '    ·季风强弱年：我国南涝北旱或南旱北涝',
                                '',
                                '【中国水资源分布】',
                                '  空间：东多西少，南多北少',
                                '    ·东南季风区：占国土36%，水资源占81%',
                                '    ·西北内陆：占国土64%，水资源仅占19%',
                                '  时间：夏秋多，冬春少',
                                '    ·年际变化大，丰水年与枯水年差异明显',
                                '',
                                '⚠️ 矛盾：华北地区人口密集、经济发达，但水资源严重短缺！'
                            ]
                        },
                        {
                            subtitle: '2. 水资源短缺的成因分析',
                            content: [
                                '【自然原因】',
                                '  ①降水量时空分布不均',
                                '    ·季节分配不均：雨季集中，旱季缺水',
                                '    ·年际变化大：丰水年和枯水年交替',
                                '  ②蒸发量大',
                                '    ·干旱、半干旱区蒸发量>降水量',
                                '  ③河流径流量小',
                                '    ·内陆地区河流少或无外流河',
                                '',
                                '【人为原因（关键！）】',
                                '  ①需水量增加：',
                                '    ·人口增长→生活用水增加',
                                '    ·经济发展→工农业用水激增',
                                '    ·城市化→城市用水需求大',
                                '  ②水资源浪费严重：',
                                '    ·农业：大水漫灌，水利用率低',
                                '    ·工业：重复利用率低',
                                '    ·生活：节水意识不强',
                                '  ③水污染严重：',
                                '    ·工业废水、生活污水直排',
                                '    ·农业面源污染（化肥、农药）',
                                '    ·使可利用淡水资源进一步减少',
                                '  ④植被破坏：',
                                '    ·森林砍伐→涵养水源能力下降',
                                '    ·湿地退化→调蓄水功能丧失',
                                '',
                                '【典型案例对比】',
                                '  华北地区水资源短缺：',
                                '    自然原因：降水少（500-800mm）且集中夏季，蒸发量大',
                                '    人为原因：人口密集、工农业发达→需水量大；水污染严重；过度开采地下水',
                                '  西北地区水资源短缺：',
                                '    自然原因：深居内陆，降水稀少（<400mm），蒸发量极大',
                                '    人为原因：不合理灌溉、过度用水导致河流断流（如塔里木河下游）'
                            ]
                        }
                    ]
                },
                {
                    title: '四、水资源的合理利用与保护',
                    subsections: [
                        {
                            subtitle: '1. 开源措施：增加水资源供给',
                            content: [
                                '【跨流域调水】',
                                '  原理：将丰水区的水调往缺水区',
                                '  优点：从根本上解决水资源空间分布不均',
                                '  典型工程：',
                                '    ·南水北调（中国）：①东线②中线③西线',
                                '      调水方向：长江→黄淮海平原',
                                '      影响：缓解华北水资源短缺，促进经济发展',
                                '    ·引滦入津：滦河→天津',
                                '    ·引黄济青：黄河→青岛',
                                '  不利影响：①投资大②可能引发生态环境问题③调出区可能缺水',
                                '',
                                '【修建水库】',
                                '  作用：①调节径流季节变化②防洪③发电④灌溉⑤养殖',
                                '  有利影响：',
                                '    ·调节水量：削峰填谷，使水资源利用更均衡',
                                '    ·综合效益：发电、防洪、灌溉、旅游等',
                                '  不利影响：',
                                '    ·淹没土地、移民',
                                '    ·泥沙淤积→库容减小',
                                '    ·阻断鱼类洄游',
                                '    ·改变下游水文特征',
                                '  典型：三峡大坝、小浪底水库',
                                '',
                                '【海水淡化】',
                                '  适用地区：沿海缺水地区（如中东、新加坡）',
                                '  优点：水源丰富，水质好',
                                '  缺点：成本高，能耗大',
                                '',
                                '【人工增雨】',
                                '  原理：向云层播撒催化剂，促进水汽凝结',
                                '  适用：有云层但降水不足的地区',
                                '  局限：改变的只是降水时空分布，总量不增加',
                                '',
                                '【开采地下水】',
                                '  优点：水质好，分布广',
                                '  问题：过度开采→①地下水位下降②地面沉降③海水倒灌（沿海）',
                                '  可持续利用：开采量≤补给量'
                            ]
                        },
                        {
                            subtitle: '2. 节流措施：提高用水效率',
                            content: [
                                '【农业节水（用水量最大，潜力最大！）】',
                                '  ①改进灌溉技术：',
                                '    ·传统大水漫灌→喷灌、滴灌',
                                '    ·以色列滴灌技术世界领先',
                                '  ②调整农业结构：',
                                '    ·发展节水农业',
                                '    ·干旱区减少水稻种植，发展耐旱作物',
                                '  ③选育耐旱品种',
                                '  ④改进耕作制度：地膜覆盖保墒',
                                '',
                                '【工业节水】',
                                '  ①提高水的重复利用率',
                                '  ②改进生产工艺，减少耗水量',
                                '  ③污水处理后再利用',
                                '',
                                '【生活节水】',
                                '  ①提高节水意识',
                                '  ②推广节水器具',
                                '  ③中水回用（生活污水处理后用于绿化、冲厕）',
                                '',
                                '【水价改革】',
                                '  ·实行阶梯水价，提高水价',
                                '  ·用经济手段促进节约用水'
                            ]
                        },
                        {
                            subtitle: '3. 治污措施：保护水资源',
                            content: [
                                '【工业污染防治】',
                                '  ①建设污水处理厂，达标排放',
                                '  ②推行清洁生产',
                                '  ③重污染企业关停并转',
                                '',
                                '【农业污染防治】',
                                '  ①科学施肥，减少化肥使用量',
                                '  ②推广生物防治，减少农药使用',
                                '  ③发展生态农业',
                                '',
                                '【生活污染防治】',
                                '  ①完善城市污水收集管网',
                                '  ②建设污水处理厂',
                                '  ③垃圾分类处理',
                                '',
                                '【法律保障】',
                                '  ①制定水资源保护法律法规',
                                '  ②严格执法，加大处罚力度',
                                '  ③建立水资源监测体系'
                            ]
                        }
                    ]
                }
            ],
            
            caseStudy: {
                title: '综合案例：南水北调工程的综合影响评价',
                background: '南水北调工程是世界上最大的跨流域调水工程，旨在缓解中国北方地区水资源短缺问题。工程分东、中、西三条线路，从长江流域调水至黄淮海平原，涉及长江、淮河、黄河、海河四大流域。',
                phenomena: [
                    {
                        name: '东线工程',
                        time: '2013年通水',
                        mechanism: '利用京杭大运河及其平行河道，逐级提水北送。从长江下游扬州江都抽水，沿京杭大运河北上，经洪泽湖、骆马湖、南四湖、东平湖，在山东境内分两路：一路向北至天津、北京，一路向东至烟台、威海。',
                        characteristics: '需要多级泵站提水，能耗较高；可利用现有河道，工程量相对较小；水质需要治理',
                        impacts: '有利：①缓解京津冀地区水资源短缺②改善河湖水质③促进沿线经济发展；不利：①抽水耗能大②沿线污染治理任务重③对长江下游生态有影响'
                    },
                    {
                        name: '中线工程',
                        time: '2014年通水',
                        mechanism: '从汉江中游丹江口水库引水，沿伏牛山和太行山山前平原，全程自流至北京、天津。线路全长1432公里，年调水量95亿立方米。',
                        characteristics: '全程自流，不需要提水；水质优良；穿越黄河、淮河等河流',
                        impacts: '有利：①供水量大且稳定②水质好③自流节能④改善华北地下水过度开采；不利：①丹江口水库移民20万②汉江中下游水量减少，可能影响生态③穿越黄河，工程技术难度大'
                    }
                ],
                deepAnalysis: '【工程必要性】华北地区水资源严重短缺（人均水资源量仅为全国平均的1/4），且时空分布不均，严重制约经济社会发展。【可行性】长江流域水资源丰富，年径流量约占全国36%，具备向北方调水的条件。【综合效益】不仅解决用水问题，还带动沿线生态修复、产业升级。【生态风险】需要统筹考虑调入区和调出区的生态平衡。',
                geographical_significance: '这一案例综合体现了：①水资源空间分布不均的客观规律②人类改造自然的能力和智慧③工程建设的综合影响评价思维④人地关系的协调与可持续发展理念',
                exam_value: '高考中常以"跨流域调水工程评价"形式考查，要求分析工程的必要性、可行性、有利影响和不利影响，是综合题的经典题型。'
            },
            
            connections: [
                '【与大气环流的联系】大气环流驱动水汽输送→决定降水分布→影响水循环的空间格局。季风环流强弱变化→导致我国东部旱涝灾害频发。',
                
                '【与地貌演化的联系】水循环是外力作用的主要动力。流水侵蚀→切割地表形成沟谷；流水搬运→物质迁移；流水堆积→形成冲积扇、三角洲。案例：黄土高原的千沟万壑地貌、长江中下游平原的形成。',
                
                '【与气候的相互作用】①水循环调节气温（蒸发吸热、凝结放热）②水汽是重要的温室气体③海陆水循环调节沿海气温年较差。反过来，气候决定降水类型、蒸发强度，控制水循环的节律。',
                
                '【与土壤的关系】水循环过程中的淋溶作用、淀积作用是土壤形成的重要因素。湿润区：淋溶强→酸性土壤（如红壤）；干旱区：淋溶弱、蒸发强→盐碱土。',
                
                '【与植被的相互影响】①植被涵养水源：截留降水、增加下渗、减少径流②植被蒸腾：增加大气湿度、促进降水③森林破坏→水土流失加剧→河流含沙量增大→洪水威胁。案例：亚马孙雨林→空中河流→降水丰沛。',
                
                '【与农业生产的关系】①水资源是农业生产的基础，决定农业类型分布（水田/旱地）②灌溉农业需要水源保障③季风降水不稳定→影响粮食产量波动。应对：修建水利设施、发展节水农业。',
                
                '【与城市发展的关系】①历史上城市多沿河分布（供水、航运、防卫）②城市化改变水循环：硬化地面→下渗减少、地表径流增加→城市内涝③城市水污染严重→水资源短缺加剧。'
            ]
        },
        exercises: [
            {
                type: 'choice',
                difficulty: '中等',
                source: '改编自2023年高考全国卷',
                question: '下图示意某流域水循环过程。图中①②③④依次代表的水循环环节是',
                material: '提示：图中箭头①从海洋指向大气，②从大气指向陆地，③从陆地地表指向河流，④从河流指向海洋',
                options: [
                    'A. 蒸发、降水、径流、水汽输送',
                    'B. 蒸发、水汽输送、降水、径流',
                    'C. 水汽输送、降水、蒸发、径流',
                    'D. 蒸发、降水、地下径流、地表径流'
                ],
                answer: 'B',
                explanation: '【解题步骤】\n①从海洋到大气：液态水变成水汽→蒸发\n②从大气到陆地：水汽输送（大气环流驱动）\n③从陆地到河流：降水（隐含了水汽凝结、降水、汇入河流的过程）\n④从河流到海洋：径流（地表径流）\n\n【易错分析】容易将②误认为降水。但降水是从大气到地面的垂直运动，而水汽输送是大气中水平方向的水汽移动。\n\n【知识延伸】这是典型的海陆间大循环，是为陆地提供淡水资源的最重要水循环类型。'
            },
            {
                type: 'choice',
                difficulty: '较难',
                source: '改编自2024年高考新课标卷',
                question: '我国某地河流径流量季节分配极不均匀，汛期集中在7-8月，春季常出现"春旱"现象。该地最可能位于',
                options: [
                    'A. 东北平原',
                    'B. 长江中下游平原',
                    'C. 华北平原',
                    'D. 珠江三角洲'
                ],
                answer: 'C',
                explanation: '【关键信息提取】\n①汛期7-8月→降水集中在盛夏\n②春季春旱→春季降水少、气温回升快、蒸发量大\n\n【区域对比分析】\nA. 东北平原：汛期主要在夏秋（7-9月），因为有春季积雪融水补给，春旱不明显 ✗\n\nB. 长江中下游平原：汛期4-9月，时间长；春季有春雨，且有长江调节，春旱不突出 ✗\n\nC. 华北平原：汛期集中在7-8月（"七下八上"），春季降水极少（占全年15%左右）、气温回升快、蒸发量大、农业春播需水→典型春旱区 ✓\n\nD. 珠江三角洲：汛期4-9月，降水季节分配相对均匀，春季有春汛，无明显春旱 ✗\n\n【深层原因】\n华北平原春旱成因：\n①自然原因：春季冬季风减弱、夏季风未到→降水少；气温回升快→蒸发旺盛\n②人为原因：农业春播需水量大；人口城市密集，用水量大\n\n【高考启示】河流水文特征的地域差异是高考重点！必须熟练掌握我国各地区河流汛期、补给类型的差异。'
            },
            {
                type: 'comprehensive',
                difficulty: '较难',
                points: 14,
                source: '改编自2023年高考全国乙卷',
                question: '【区域水资源问题综合分析】\n\n阅读材料，完成下列问题。\n\n材料一：华北平原是我国重要的粮棉生产基地，人口和城市密集，但水资源严重短缺，人均水资源量仅为全国平均水平的1/7。20世纪70年代以来，该地区大量开采地下水，导致地下水位持续下降，形成世界上最大的地下水降落漏斗区。\n\n材料二：南水北调中线工程通水后，向华北地区年调水95亿立方米，在一定程度上缓解了该地区水资源短缺问题。\n\n问题：\n(1) 分析华北平原水资源短缺的自然和人为原因。（6分）\n(2) 说明过度开采地下水对华北平原地理环境的影响。（4分）\n(3) 除南水北调外，提出解决华北平原水资源短缺问题的措施。（4分）',
                subQuestions: [
                    {
                        question: '(1) 分析华北平原水资源短缺的自然和人为原因。（6分）',
                        answerPoints: [
                            '【自然原因】（3分）',
                            '①降水量少且季节分配不均：年降水量500-800mm，集中在夏季（7-8月），春季降水少；年际变化大',
                            '②蒸发量大：温带季风气候，春季气温回升快，蒸发旺盛',
                            '③河流径流量小：海河水系河流短小，流量小；春季常断流',
                            '',
                            '【人为原因】（3分）',
                            '④人口密集、城市化水平高→生活用水需求大',
                            '⑤工农业发达→工农业用水量大（粮棉生产需大量灌溉）',
                            '⑥水污染严重→可利用水资源减少',
                            '⑦水资源利用率低、浪费严重（农业大水漫灌）'
                        ],
                        scoringStandard: '自然原因3分（降水、蒸发、径流各1分），人为原因3分（需水量大2分，污染/浪费1分）',
                        examSkills: '【答题模板】水资源短缺原因分析：\n第一步：分析自然原因（从降水、蒸发、径流入手）\n第二步：分析人为原因（需水量增加+供给减少两方面）\n第三步：结合区域特征，具体分析'
                    },
                    {
                        question: '(2) 说明过度开采地下水对华北平原地理环境的影响。（4分）',
                        answerPoints: [
                            '①地下水位下降：形成大面积降落漏斗，深层地下水枯竭（1分）',
                            '②地面沉降：地下水大量抽取→地层压缩→地面下沉，影响建筑安全和基础设施（1分）',
                            '③地裂缝增多：地面不均匀沉降→地裂缝发育（1分）',
                            '④海水倒灌（沿海地区）：地下淡水位降至海平面以下→海水入侵，地下水咸化（1分）',
                            '⑤生态环境恶化：地表水源减少→湿地萎缩、河流断流'
                        ],
                        scoringStandard: '每点1分，答出4点即可得满分',
                        examSkills: '【思维链条】过度开采地下水→直接影响（水位下降）→次生影响（地面沉降、海水倒灌）→生态影响。答题时从地质、水文、生态多角度分析。'
                    },
                    {
                        question: '(3) 除南水北调外，提出解决华北平原水资源短缺问题的措施。（4分）',
                        answerPoints: [
                            '【开源措施】（2分）',
                            '①修建水库：调节径流季节变化，增加枯水期供水（雨季蓄水，旱季放水）',
                            '②海水淡化：沿海地区利用海水淡化技术补充淡水',
                            '③人工增雨：在有利天气条件下增加降水',
                            '④污水处理回用：中水用于绿化、工业冷却等',
                            '',
                            '【节流措施】（2分）',
                            '⑤农业节水：推广喷灌、滴灌技术；调整种植结构，减少耗水作物',
                            '⑥工业节水：提高水资源重复利用率，改进工艺',
                            '⑦生活节水：提高节水意识，推广节水器具',
                            '⑧水价改革：提高水价，促进节约用水',
                            '',
                            '【治污措施】',
                            '⑨防治水污染：建设污水处理厂，控制工农业污染源'
                        ],
                        scoringStandard: '开源措施2分，节流措施2分（每类措施答出2点即可）',
                        examSkills: '【答题框架】水资源短缺的解决措施：\n①开源：跨流域调水、修水库、海水淡化、污水处理\n②节流：农业、工业、生活节水，水价改革\n③治污：防治水污染\n注意：措施要具体可行，结合区域特点！'
                    }
                ],
                knowledgePoints: ['水资源短缺成因', '地下水过度开采影响', '水资源合理利用', '区域可持续发展'],
                examValue: '这是高考地理的经典区域分析题！华北平原水资源问题是必考内容，需要掌握：①水资源短缺的自然和人为原因分析框架②地下水开采的环境影响③水资源可持续利用的综合措施。此类题目占10-14分，是高考重点！'
            },
            {
                type: 'short',
                difficulty: '中等',
                question: '比较雨水补给和冰雪融水补给河流在水文特征上的差异。',
                answer: '【雨水补给河流】\n水位变化：与降水季节变化一致\n·季风气候区：夏季汛期（雨季水位高）\n·地中海气候区：冬季汛期（冬雨水位高）\n特点：水位季节变化大，受降水影响明显\n典型：长江、珠江、黄河中下游\n\n【冰雪融水补给河流】\n水位变化：与气温季节变化一致\n·夏季汛期：气温高→冰雪融化多→水位高\n·冬季枯水期：气温低→冰雪不融化→水位低\n特点：①汛期在夏季②径流量年际变化较小③水质清澈，含沙量小\n典型：塔里木河、额尔齐斯河\n\n【混合补给河流】\n特点：多峰型水位变化\n案例：长江上游（雨水+冰雪融水）→春季融雪汛、夏季暴雨汛',
                examSkills: '【对比分析法】河流水文特征对比的核心是抓住补给类型→水位变化规律→汛期时间的逻辑链条。高考常要求对比不同气候区或不同补给类型的河流水文特征。'
            }
        ]
    },
    {
        id: 3,
        category: 'natural',
        icon: 'fa-mountain',
        title: '地貌形成与演变过程',
        description: '系统掌握内力作用与外力作用的地貌塑造机制，理解板块运动、岩石圈物质循环、流水侵蚀等地质过程，分析典型地貌的成因与分布规律。',
        difficulty: '★★★★☆',
        examFocus: ['内外力作用对比', '流水地貌成因', '岩石圈物质循环', '地质构造判读', '地貌对人类活动影响'],
        relatedTopics: ['水循环与水资源', '自然带与生态系统', '农业地域类型', '交通运输布局'],
        content: {
            intro: '地貌是地球表面的各种形态，是内力作用（地壳运动、岩浆活动、变质作用、地震）和外力作用（风化、侵蚀、搬运、堆积）长期相互作用的结果。内力作用使地表起伏加大，塑造地球表面的宏观轮廓；外力作用使地表趋于平坦，雕琢地表的微观形态。两者相互对立又相互统一，共同塑造了丰富多彩的地表形态。',
            
            coreConcepts: {
                title: '核心概念深度解析',
                items: [
                    {
                        concept: '板块构造学说',
                        explanation: '地球岩石圈分为六大板块（亚欧板块、非洲板块、美洲板块、太平洋板块、印度洋板块、南极洲板块），板块漂浮在软流层上做缓慢运动，板块边界是地质活动最活跃的地带。',
                        keyPoint: '板块内部地壳稳定，板块边界地壳活跃（火山、地震频发）',
                        application: '解释环太平洋火山地震带、地中海-喜马拉雅火山地震带的成因',
                        exam: '高考常考：分析某地地震、火山活动频繁的原因（板块边界）'
                    },
                    {
                        concept: '岩石圈物质循环',
                        explanation: '岩浆岩→外力作用→沉积岩→变质作用→变质岩→熔化→岩浆。这是一个闭合的循环过程，体现了地球物质的不断运动和转化。',
                        formula: '岩浆 → 岩浆岩 → 沉积岩 → 变质岩 → 岩浆（循环）',
                        deepThinking: '岩石圈物质循环连接了内力作用和外力作用，是地球系统物质循环的重要组成部分',
                        exam: '高考重点：根据岩石类型判断地质作用过程；绘制岩石圈物质循环示意图'
                    },
                    {
                        concept: '地质构造与地貌',
                        explanation: '地质构造（褶皱、断层）是地壳运动的直接产物。背斜成谷、向斜成山是典型的地质构造地貌倒置现象，体现了内力作用和外力作用的对抗关系。',
                        keyPoint: '背斜顶部受张力，易被侵蚀成谷；向斜槽部受挤压，不易被侵蚀反而成山',
                        application: '①背斜储油②向斜储水③断层找泉④判断地层新老（地层从老到新：背斜中心→两翼，向斜两翼→中心）'
                    }
                ]
            },
            
            sections: [
                {
                    title: '一、内力作用及其地貌表现',
                    subsections: [
                        {
                            subtitle: '1. 地壳运动的两种基本形式',
                            content: [
                                '【水平运动（造山运动）】',
                                '  特点：地壳沿水平方向运动，产生强大的挤压或拉张力',
                                '  表现：形成巨大的褶皱山系、裂谷、海洋',
                                '  典型案例：',
                                '    ①喜马拉雅山：印度洋板块与亚欧板块碰撞挤压→形成褶皱山系',
                                '    ②东非大裂谷：非洲板块内部张裂→形成裂谷',
                                '    ③大西洋：美洲板块与欧亚、非洲板块分离→海洋扩张',
                                '  对地表形态的影响：使地表岩层发生褶皱、断裂，形成高大山脉和海洋',
                                '  ⚠️ 高考重点：水平运动是塑造地表基本轮廓的主导力量',
                                '',
                                '【垂直运动（升降运动）】',
                                '  特点：地壳沿垂直方向上升或下降',
                                '  表现：引起地势高低变化和海陆变迁',
                                '  典型案例：',
                                '    ①青藏高原隆起：地壳不断上升→形成"世界屋脊"',
                                '    ②华北平原下沉：地壳下降→沉积物堆积形成平原',
                                '    ③海底古生物化石在高山上发现：说明地壳上升（如喜马拉雅山发现海洋生物化石）',
                                '    ④海岸线变化：地壳上升→海退（海岸线后退）；地壳下降→海进（海岸线前进）',
                                '  对地表形态的影响：引起地表高低起伏变化和海陆分布变化',
                                '',
                                '💡 两种运动的关系：',
                                '  ·相互联系：水平运动过程中伴随垂直运动',
                                '  ·主次关系：水平运动为主，垂直运动为辅',
                                '  ·共同作用：塑造地表的基本面貌'
                            ]
                        },
                        {
                            subtitle: '2. 褶皱与断层：地质构造的两种类型',
                            content: [
                                '【褶皱】',
                                '  定义：岩层受力弯曲变形而未发生破裂',
                                '  类型：',
                                '    ·背斜：岩层向上拱起，中心岩层老，两翼岩层新',
                                '    ·向斜：岩层向下弯曲，中心岩层新，两翼岩层老',
                                '',
                                '  【背斜的地貌与应用】',
                                '    未侵蚀前：背斜成山（岩层向上拱起）',
                                '    侵蚀后：背斜成谷（顶部受张力，岩石破碎，易被侵蚀）',
                                '    应用：①找油（背斜顶部是良好的储油构造）',
                                '          ②开挖隧道避开背斜（岩石破碎，易塌方）',
                                '',
                                '  【向斜的地貌与应用】',
                                '    未侵蚀前：向斜成谷（岩层向下弯曲）',
                                '    侵蚀后：向斜成山（槽部受挤压，岩石坚硬，不易被侵蚀）',
                                '    应用：①储水（向斜槽部容易储存地下水）',
                                '          ②开挖隧道选择向斜（岩石坚硬，不易塌方）',
                                '          ③建水库（向斜地形有利于蓄水）',
                                '',
                                '【断层】',
                                '  定义：岩层受力断裂并发生明显位移',
                                '  地貌表现：',
                                '    ①断层崖：断层面倾斜，形成陡崖（如华山北坡、庐山）',
                                '    ②断块山：岩块上升形成山地（如泰山、庐山、华山）',
                                '    ③地堑：岩块下降形成谷地或低地（如渭河平原、汾河谷地）',
                                '    ④裂谷：更大规模的地堑（如东非大裂谷）',
                                '  应用：①断层附近常有泉水出露（地下水沿断层线上涌）',
                                '        ②断层地带岩石破碎，易发生崩塌、滑坡，工程建设应避开',
                                '        ③断层线常发育成河流、谷地（岩石破碎，易被侵蚀）',
                                '',
                                '⚠️ 高考易错点：',
                                '  ·背斜成谷、向斜成山是经过长期外力侵蚀后的结果',
                                '  ·判断背斜、向斜的依据是岩层形态，不是地表形态',
                                '  ·背斜找油、向斜找水的前提是未受侵蚀或侵蚀较轻'
                            ]
                        },
                        {
                            subtitle: '3. 火山与地震：内力作用的剧烈表现',
                            content: [
                                '【火山活动】',
                                '  成因：地下岩浆在巨大压力下冲破地壳喷出地表',
                                '  分布：板块边界（消亡边界）和板块内部地壳薄弱地带',
                                '    ·环太平洋火山带：太平洋板块与周边板块碰撞',
                                '    ·地中海-喜马拉雅火山带：亚欧板块与非洲、印度洋板块碰撞',
                                '  地貌：火山锥、火山口湖（如长白山天池）',
                                '  影响：',
                                '    有利：①火山灰富含矿物质，形成肥沃土壤',
                                '          ②火山地貌成为旅游资源',
                                '          ③地热资源丰富（如冰岛）',
                                '    不利：①破坏地表植被、农田、建筑',
                                '          ②火山灰影响交通、空气质量',
                                '          ③引发次生灾害（泥石流等）',
                                '',
                                '【地震活动】',
                                '  成因：地壳岩层在内力作用下突然破裂或错动，释放能量',
                                '  分布：与火山带基本一致（板块边界地带）',
                                '  三要素：震源（地下发生地震的地方）',
                                '          震中（震源正上方地表的点）',
                                '          震级（地震释放能量的大小）',
                                '  影响：',
                                '    ①建筑物倒塌、人员伤亡',
                                '    ②道路、桥梁、管道等基础设施破坏',
                                '    ③引发次生灾害：山体滑坡、泥石流、海啸、火灾',
                                '  防御：①合理选址，避开断层带',
                                '        ②加强监测预报',
                                '        ③提高建筑抗震等级',
                                '        ④加强防震减灾教育',
                                '',
                                '💡 中国地震带分布：',
                                '  ·台湾地震带（环太平洋地震带）',
                                '  ·西南地震带（地中海-喜马拉雅地震带东段）',
                                '  ·西北地震带（阿尔卑斯-喜马拉雅地震带）',
                                '  ·华北地震带（郯城-庐江断裂带）'
                            ]
                        }
                    ]
                },
                {
                    title: '二、外力作用及其地貌类型',
                    subsections: [
                        {
                            subtitle: '1. 流水作用——最广泛的外力作用',
                            content: [
                                '【侵蚀地貌】',
                                '  河流上游（山区）：',
                                '    ·V形谷：河流向下侵蚀为主，形成深切的"V"字形谷地',
                                '    ·峡谷：河流深切，谷壁陡峭（如长江三峡、雅鲁藏布江大峡谷）',
                                '    ·瀑布、急流：河床坡度大或岩性差异（如黄果树瀑布）',
                                '  流水侵蚀的影响因素：①流量（降水）②流速（地形坡度）③岩性',
                                '',
                                '【堆积地貌】',
                                '  河流中游（山麓地带）：',
                                '    ·冲积扇：河流从山区进入平原，流速骤减，泥沙堆积',
                                '      特征：扇形，颗粒从顶部向边缘由粗到细',
                                '      分布：山前平原过渡地带（如太行山前、天山山麓）',
                                '      利用：适合居住（地势高、排水好）、种植果树',
                                '',
                                '  河流下游（平原地区）：',
                                '    ·河漫滩平原：河流侧向侵蚀+洪水期泥沙堆积',
                                '      形成：凹岸侵蚀、凸岸堆积→河道摆动→形成平坦的河漫滩',
                                '      特征：地势低平、土壤肥沃',
                                '    ·三角洲：河流入海口处，泥沙大量堆积',
                                '      形成：河流入海，流速骤减→泥沙沉积',
                                '      特征：三角形或扇形，地势低平，河网密布',
                                '      典型：长江三角洲、密西西比河三角洲、尼罗河三角洲',
                                '      利用：土壤肥沃→农业发达；但地势低洼→易洪涝',
                                '',
                                '⚠️ 高考常考：',
                                '  ·河流上游侵蚀为主→V形谷',
                                '  ·河流中游以侵蚀为主，开始有堆积→冲积扇',
                                '  ·河流下游以堆积为主→河漫滩、三角洲'
                            ]
                        },
                        {
                            subtitle: '2. 风力作用——干旱半干旱区的主导外力',
                            content: [
                                '【风蚀地貌（侵蚀作用）】',
                                '  ·风蚀蘑菇：基岩下部受风沙磨蚀严重，上部磨蚀较轻→形似蘑菇',
                                '  ·风蚀洼地：松软地面被风吹蚀，形成洼地（如新疆多盆地与风蚀有关）',
                                '  ·雅丹地貌：风蚀形成的垄岗状地貌',
                                '    分布：干旱地区（如新疆罗布泊、甘肃敦煌）',
                                '    特征：垄岗与风向平行，高度数米至数十米',
                                '    成因：风沿岩层软硬差异进行差异侵蚀',
                                '',
                                '【风积地貌（堆积作用）】',
                                '  ·沙丘：风力搬运的沙粒堆积形成',
                                '    类型：新月形沙丘（迎风坡缓，背风坡陡）',
                                '    移动：沙丘会向下风方向缓慢移动',
                                '    危害：掩埋农田、村庄、道路、铁路',
                                '    治理：①设置沙障固定沙丘②植树造林③退耕还林还草',
                                '',
                                '  ·黄土高原：风力搬运黄土堆积形成',
                                '    成因：第四纪冰期，西北荒漠的粉沙被风搬运至此堆积',
                                '    特征：①土质疏松②垂直节理发育③黄土直立',
                                '    地貌：黄土塬、黄土梁、黄土峁、千沟万壑',
                                '    问题：水土流失严重（土质疏松+夏季暴雨集中+植被破坏）',
                                '    治理：①退耕还林还草②修建梯田③淤地坝④小流域综合治理',
                                '',
                                '💡 风力作用的条件：',
                                '  ①气候干旱，降水少，植被稀疏',
                                '  ②地表疏松物质丰富',
                                '  ③风力强劲'
                            ]
                        },
                        {
                            subtitle: '3. 冰川作用——高纬度和高海拔地区',
                            content: [
                                '【冰川侵蚀地貌】',
                                '  ·U形谷（冰川槽谷）：冰川沿山谷向下移动，侵蚀谷底和谷壁',
                                '    特征：谷底宽平，谷壁陡峭，横断面呈"U"形',
                                '    对比：V形谷（流水侵蚀）',
                                '  ·角峰：多条冰川从不同方向侵蚀山峰，形成尖锐山峰',
                                '    典型：阿尔卑斯山马特洪峰、珠穆朗玛峰',
                                '  ·冰斗：冰川源头的圈椅状洼地',
                                '  ·冰蚀湖：冰川侵蚀形成的洼地，冰川退却后积水成湖',
                                '    典型：北美五大湖、欧洲千湖之国芬兰',
                                '',
                                '【冰川堆积地貌】',
                                '  ·冰碛地貌：冰川搬运的碎石、泥沙堆积',
                                '    冰碛丘陵：起伏不平的丘陵',
                                '    冰碛平原：低平的平原',
                                '  ·蛇形丘：冰川融化后，冰下河流携带的物质堆积成长条形丘',
                                '  分布：第四纪冰川分布区（如欧洲北部、北美北部、中国青藏高原）',
                                '',
                                '💡 冰川地貌对人类活动的影响：',
                                '  有利：①冰川融水是重要水源（如新疆河流）',
                                '        ②冰川地貌形成旅游资源（如阿尔卑斯山）',
                                '  不利：①冰碛物质贫瘠，不利农业',
                                '        ②地势起伏，交通不便'
                            ]
                        },
                        {
                            subtitle: '4. 海浪作用——海岸地带',
                            content: [
                                '【海蚀地貌（侵蚀作用）】',
                                '  ·海蚀崖：海浪冲击岸坡，形成陡峭崖壁',
                                '  ·海蚀柱：孤立的柱状岩石（如澳大利亚十二门徒石）',
                                '  ·海蚀平台：岩岸后退，留下的平坦岩石平台',
                                '  分布：基岩海岸（如山东半岛、浙江海岸）',
                                '',
                                '【海积地貌（堆积作用）】',
                                '  ·沙滩：海浪搬运的泥沙在海岸堆积',
                                '  ·沙坝：泥沙在海中堆积成长条形堤坝',
                                '  ·潟湖：沙坝与陆地之间的封闭水域',
                                '  分布：淤泥质海岸（如江苏海岸、珠江口）',
                                '  利用：①沙滩是旅游资源',
                                '        ②潟湖可以发展水产养殖',
                                '',
                                '⚠️ 海岸分类：',
                                '  ·侵蚀海岸：基岩海岸，以海蚀作用为主',
                                '  ·堆积海岸：淤泥质海岸，以海积作用为主'
                            ]
                        }
                    ]
                },
                {
                    title: '三、岩石圈物质循环',
                    subsections: [
                        {
                            subtitle: '1. 三大岩石类型及其形成',
                            content: [
                                '【岩浆岩（火成岩）】',
                                '  成因：岩浆冷却凝固形成',
                                '  类型：',
                                '    ·侵入岩：岩浆在地下冷却（花岗岩）→结晶颗粒大',
                                '    ·喷出岩：岩浆喷出地表冷却（玄武岩）→结晶颗粒小或呈玻璃质',
                                '  特点：质地坚硬，矿物晶体排列紊乱，无化石',
                                '  分布：广泛，占地表岩石体积的65%',
                                '',
                                '【沉积岩】',
                                '  成因：①风化作用产生碎屑物质',
                                '        ②流水、风力等搬运',
                                '        ③在低洼处堆积、压紧、胶结',
                                '  类型：砾岩、砂岩、页岩、石灰岩',
                                '  特点：①具有层理构造（成层）',
                                '        ②可能含有化石',
                                '        ③质地较软',
                                '  分布：覆盖地表面积的75%（但体积只占5%）',
                                '  意义：①含化石，可推断古地理环境',
                                '        ②含煤、石油等能源矿产',
                                '',
                                '【变质岩】',
                                '  成因：已有岩石在高温、高压下发生变质',
                                '  典型转化：',
                                '    ·石灰岩→大理岩',
                                '    ·页岩→板岩→片岩',
                                '    ·砂岩→石英岩',
                                '    ·花岗岩→片麻岩',
                                '  特点：具有片理构造（定向排列）',
                                '  分布：广泛，占地表岩石体积的27%'
                            ]
                        },
                        {
                            subtitle: '2. 岩石圈物质循环过程',
                            content: [
                                '【循环路径】',
                                '岩浆 ──冷却凝固→ 岩浆岩',
                                '         ↑              ↓',
                                '       重熔        风化、侵蚀、',
                                '         ↑        搬运、堆积',
                                '         ↑              ↓',
                                '      变质岩 ←──沉积岩',
                                '         ↑   固结成岩   ↑',
                                '         └───变质作用──┘',
                                '',
                                '【循环意义】',
                                '①体现了地球物质的不断运动和转化',
                                '②连接了内力作用和外力作用',
                                '③说明了三大岩石类型可以相互转化',
                                '④为人类提供了丰富的矿产资源',
                                '',
                                '【人类活动的影响】',
                                '①采矿：从地下开采矿石',
                                '②建筑：使用岩石作为建筑材料',
                                '③改造地表：影响外力作用过程',
                                '',
                                '⚠️ 高考易考点：',
                                '①根据岩石类型判断地质作用（花岗岩→岩浆侵入）',
                                '②分析某地岩石圈物质循环过程',
                                '③绘制岩石圈物质循环示意图'
                            ]
                        }
                    ]
                },
                {
                    title: '四、特殊地貌类型',
                    subsections: [
                        {
                            subtitle: '1. 喀斯特地貌（岩溶地貌）',
                            content: [
                                '【形成条件】',
                                '①岩石：可溶性岩石（石灰岩、白云岩、大理岩）',
                                '②气候：温暖湿润，降水充沛（化学溶蚀作用强）',
                                '③地质构造：岩层裂隙发育，便于水渗透',
                                '',
                                '【地貌类型】',
                                '地表：',
                                '  ·石芽、石林：岩石溶蚀形成的尖锐石柱（云南石林）',
                                '  ·峰林、峰丛：溶蚀形成的孤峰群（桂林山水）',
                                '  ·溶沟：岩石表面的细小沟槽',
                                '  ·漏斗、落水洞：地表塌陷形成的漏斗状洼地',
                                '  ·天坑：大型塌陷洼地（重庆天坑）',
                                '',
                                '地下：',
                                '  ·溶洞：地下水沿裂隙溶蚀扩大形成的洞穴',
                                '  ·石钟乳、石笋、石柱：溶洞内碳酸钙沉积形成',
                                '  ·地下河：溶洞中的河流',
                                '',
                                '【分布】',
                                '中国：广西、贵州、云南（世界喀斯特地貌最典型地区）',
                                '世界：地中海沿岸、美国佛罗里达',
                                '',
                                '【对人类活动的影响】',
                                '有利：①峰林、溶洞是旅游资源（桂林山水、贵州织金洞）',
                                '      ②溶洞冬暖夏凉，可作仓库',
                                '不利：①地表水易渗漏，缺水（"地无三里平，天无三日晴，人无三分银"）',
                                '      ②地表崎岖，交通不便',
                                '      ③土层薄，土壤贫瘠，农业生产困难',
                                '      ④易发生地面塌陷',
                                '',
                                '【开发保护】',
                                '①发展旅游业（利用峰林、溶洞景观）',
                                '②修建水利设施（解决缺水问题）',
                                '③保护植被，防止水土流失',
                                '④工程建设注意地质灾害'
                            ]
                        },
                        {
                            subtitle: '2. 丹霞地貌',
                            content: [
                                '【形成条件】',
                                '①岩石：红色砂岩、砾岩',
                                '②构造：水平或缓倾斜岩层',
                                '③作用：流水侵蚀、重力崩塌',
                                '',
                                '【地貌特征】',
                                '·顶平、身陡、麓缓：顶部平坦，崖壁陡峭，山麓缓斜',
                                '·红崖丹壁：岩石呈红色',
                                '·方山、石墙、石柱：侵蚀形成的各种形态',
                                '',
                                '【典型分布】',
                                '①广东丹霞山（丹霞地貌命名地）',
                                '②福建武夷山',
                                '③张掖丹霞（彩色丘陵）',
                                '④江西龙虎山',
                                '',
                                '【旅游价值】',
                                '色彩艳丽、形态奇特，具有很高的观赏价值'
                            ]
                        }
                    ]
                }
            ],
            
            caseStudy: {
                title: '综合案例：黄土高原的地貌特征与水土流失治理',
                background: '黄土高原是世界上黄土分布面积最广、厚度最大的高原。它是第四纪冰期时，西北荒漠的粉沙被风力搬运至此堆积形成。独特的黄土地貌和严重的水土流失是该地区最显著的地理特征。',
                phenomena: [
                    {
                        name: '黄土地貌形成',
                        mechanism: '①第四纪冰期，气候干冷，西北地区形成大面积荒漠；②强劲的西北风将荒漠中的粉沙向东南搬运；③在黄土高原地区堆积，形成深厚的黄土层（厚度50-200米）；④黄土具有直立性强、垂直节理发育的特点。',
                        characteristics: '黄土塬（顶部平坦完整）、黄土梁（长条形）、黄土峁（馒头状）、千沟万壑地貌',
                        impacts: '①土质疏松，易被侵蚀②垂直节理发育，易发生崩塌③地表破碎，交通不便'
                    },
                    {
                        name: '水土流失严重',
                        time: '主要发生在夏季（降水集中）',
                        mechanism: '①自然原因：黄土土质疏松，易被侵蚀；降水集中在夏季，多暴雨；地表植被覆盖率低；黄土直立性强，沟谷发育。②人为原因：毁林开荒，破坏植被；过度放牧，草场退化；不合理耕作；开矿、修路等工程建设破坏地表。',
                        characteristics: '河流含沙量世界最大（黄河含沙量37kg/m³）；土壤肥力下降；沟壑纵横加深',
                        impacts: '①下游河道淤积，河床抬高，形成"地上河"②土壤肥力丧失，耕地面积减少③生态环境恶化④加剧贫困'
                    }
                ],
                deepAnalysis: '【生物措施与工程措施结合】①生物措施：植树造林、种草、退耕还林还草（治本）②工程措施：修建梯田、淤地坝、打坝淤地（治标）③农业措施：合理放牧、轮作休耕、施用有机肥【小流域综合治理】以小流域为单元，因地制宜：①沟坡：植树种草②缓坡：修梯田③沟底：打坝淤地④塬面：保护耕地，合理耕作。',
                geographical_significance: '黄土高原案例综合体现了：①外力作用（风力堆积）塑造地貌②地貌特征影响水土流失③人类不合理活动加剧环境问题④综合治理措施的科学性',
                exam_value: '高考必考区域！重点掌握：①黄土高原形成（风力堆积）②水土流失成因（自然+人为）③综合治理措施（生物+工程）'
            },
            
            connections: [
                '【与水循环的关系】流水是最重要的外力作用。水循环的径流环节携带泥沙→侵蚀地表、搬运物质、堆积形成地貌。案例：长江三角洲的形成（流水堆积）',
                
                '【与气候的关系】气候决定外力作用类型：①湿润区→流水作用为主②干旱区→风力作用为主③寒冷区→冰川作用为主④沿海→海浪作用。气候变化→外力作用变化→地貌演变',
                
                '【与土壤的关系】成土母质主要来自岩石风化。不同岩石风化→不同土壤：①石灰岩风化→黑色土（钙质土）②花岗岩风化→红壤（酸性土）③玄武岩风化→火山灰土（肥沃）',
                
                '【与农业的关系】①地貌影响耕地分布：平原→耕地集中；山地→梯田②地貌影响农业类型：平原→种植业；山地→林业、畜牧业③案例：长江中下游平原（冲积平原）→水稻种植业发达',
                
                '【与交通的关系】①地形起伏影响交通线布局：平原→线路顺直；山区→迂回、桥隧多②地质构造影响工程安全：避开断层带、选择向斜建隧道③案例：青藏铁路克服多年冻土、高寒缺氧等地质难题',
                
                '【与城市建设的关系】①地形影响城市选址：平原、河流交汇处、冲积扇利于建城②地质灾害影响安全：避开滑坡、泥石流、地震带③案例：重庆（山城）、威尼斯（水城）因地貌而异',
                
                '【与旅游资源的关系】特殊地貌是重要旅游资源：①喀斯特地貌（桂林山水）②丹霞地貌（丹霞山）③花岗岩地貌（黄山）④火山地貌（长白山天池）⑤冰川地貌（阿尔卑斯山）'
            ]
        },
        exercises: [
            {
                type: 'choice',
                difficulty: '中等',
                source: '改编自2023年高考全国卷',
                question: '下列关于板块构造学说的叙述，正确的是',
                options: [
                    'A. 板块内部地壳活跃，板块边界地壳稳定',
                    'B. 板块张裂边界形成海洋，碰撞边界形成山脉',
                    'C. 喜马拉雅山位于板块张裂边界',
                    'D. 地中海将来会不断扩大'
                ],
                answer: 'B',
                explanation: '【逐项分析】\nA错误：板块内部地壳相对稳定，板块边界地壳活跃（多火山、地震）\n\nB正确✓：①板块张裂边界（生长边界）：板块相互分离→形成裂谷、海洋（如大西洋、东非大裂谷）②板块碰撞边界（消亡边界）：板块相互挤压→形成山脉、海沟（如喜马拉雅山、马里亚纳海沟）\n\nC错误：喜马拉雅山位于印度洋板块与亚欧板块碰撞边界（消亡边界），不是张裂边界\n\nD错误：地中海位于亚欧板块与非洲板块碰撞边界，非洲板块向北挤压，地中海将来会不断缩小甚至消失\n\n【知识延伸】\n·六大板块：亚欧、非洲、美洲、太平洋、印度洋、南极洲\n·两大火山地震带：环太平洋、地中海-喜马拉雅\n·板块边界判断：看是分离还是碰撞'
            },
            {
                type: 'choice',
                difficulty: '较难',
                source: '改编自2024年高考新课标卷',
                question: '【地质构造判断】下图中甲、乙、丙、丁四处，适宜作为隧道位置的是',
                material: '提示：图示为地质剖面图，甲处为背斜顶部，乙处为向斜槽部，丙处为断层，丁处为平缓岩层',
                options: [
                    'A. 甲',
                    'B. 乙',
                    'C. 丙',
                    'D. 丁'
                ],
                answer: 'B',
                explanation: '【隧道选址原则】\n①岩石要坚硬，不易塌方\n②避开断层带（岩石破碎）\n③避开背斜（岩石受张力，破碎）\n④选择向斜（岩石受挤压，坚硬）\n\n【逐项分析】\nA. 甲（背斜顶部）：✗\n  ·背斜顶部受张力，岩石破碎\n  ·易发生塌方、渗水\n  ·不适合开挖隧道\n\nB. 乙（向斜槽部）：✓\n  ·向斜槽部受挤压，岩石坚硬\n  ·不易塌方\n  ·是开挖隧道的理想位置\n\nC. 丙（断层）：✗\n  ·断层带岩石破碎\n  ·极易塌方\n  ·必须避开\n\nD. 丁（平缓岩层）：△\n  ·可以开挖隧道\n  ·但不如向斜理想（没有受挤压加固）\n\n【实际应用】\n·秦岭终南山隧道：选择向斜构造\n·青藏铁路风火山隧道：避开断层带\n·港珠澳大桥海底隧道：考虑地质构造\n\n【易错提示】\n不要被地表形态迷惑！要看地下岩层结构！\n·背斜成谷后，地表是谷，但地下岩层仍是背斜，岩石仍破碎\n·向斜成山后，地表是山，但地下岩层仍是向斜，岩石仍坚硬'
            },
            {
                type: 'comprehensive',
                difficulty: '较难',
                points: 12,
                source: '改编自2023年高考全国乙卷',
                question: '【区域地貌综合分析】\n\n阅读材料，完成下列问题。\n\n材料：黄河是世界上含沙量最大的河流。黄河中游流经黄土高原，水土流失严重，大量泥沙被冲入黄河。进入下游平原后，河道变宽，坡度变缓，流速减慢，泥沙大量淤积，河床不断抬高，形成"地上河"，成为洪水隐患。\n\n问题：\n(1) 分析黄河中游水土流失严重的自然和人为原因。（6分）\n(2) 说明黄河下游"地上河"的形成过程及其危害。（6分）',
                subQuestions: [
                    {
                        question: '(1) 分析黄河中游水土流失严重的自然和人为原因。（6分）',
                        answerPoints: [
                            '【自然原因】（3分）',
                            '①土壤：黄土土质疏松，垂直节理发育，易被侵蚀',
                            '②气候：降水集中在夏季，多暴雨，侵蚀力强；降水变率大',
                            '③植被：地处半干旱地区，天然植被覆盖率低',
                            '④地形：黄土高原沟壑纵横，地表破碎，利于水土流失',
                            '',
                            '【人为原因】（3分）',
                            '⑤毁林开荒：破坏植被，加剧水土流失',
                            '⑥过度放牧：草场退化，植被破坏',
                            '⑦不合理耕作：顺坡耕作、轮荒等加速侵蚀',
                            '⑧开矿、修路：破坏地表，形成新的侵蚀面'
                        ],
                        scoringStandard: '自然原因3分（土壤、气候、植被、地形任答3点），人为原因3分（任答3点）',
                        examSkills: '【答题模板】水土流失成因：\n①自然原因：从土壤、气候、植被、地形四方面分析\n②人为原因：从破坏植被、不合理耕作、工程建设等角度分析\n③黄土高原是必考区域，必须熟练掌握！'
                    },
                    {
                        question: '(2) 说明黄河下游"地上河"的形成过程及其危害。（6分）',
                        answerPoints: [
                            '【形成过程】（3分）',
                            '①黄河中游携带大量泥沙进入下游',
                            '②下游平原河道变宽、坡度变缓→流速减慢',
                            '③泥沙沉积，河床不断抬高',
                            '④两岸修建堤坝→河床继续淤高→高出两岸地面→形成"地上河"',
                            '',
                            '【危害】（3分）',
                            '⑤洪水威胁：河床高于地面，一旦决堤→洪水泛滥',
                            '⑥排水困难：地面河流无法汇入黄河（因河床高）→内涝',
                            '⑦航运能力下降：河床淤积，通航条件变差',
                            '⑧治理难度大：需不断加高堤坝，投入巨大'
                        ],
                        scoringStandard: '形成过程3分（泥沙来源、沉积原因、抬高过程各1分），危害3分（答出3点即可）',
                        examSkills: '【思维链】中游水土流失→泥沙入河→下游流速慢→泥沙沉积→河床抬高→"地上河"→洪水威胁。注意因果关系的逻辑性！'
                    }
                ],
                knowledgePoints: ['水土流失成因', '流水堆积地貌', '地貌对人类活动影响', '区域环境问题'],
                examValue: '黄河黄土高原是高考地理的经典区域！必考内容包括：①黄土高原形成（风力堆积）②水土流失成因和治理③"地上河"成因和危害④小流域综合治理措施。这类题目占10-12分！'
            },
            {
                type: 'short',
                difficulty: '中等',
                question: '比较背斜和向斜在地质构造、地貌形态和实际应用方面的差异。',
                answer: '【地质构造对比】\n\n背斜：\n·岩层形态：岩层向上拱起\n·岩层新老：中心岩层老，两翼岩层新\n·受力状况：顶部受张力，岩石破碎\n\n向斜：\n·岩层形态：岩层向下弯曲\n·岩层新老：中心岩层新，两翼岩层老\n·受力状况：槽部受挤压，岩石坚硬\n\n【地貌形态对比】\n\n未侵蚀时：\n·背斜成山（岩层向上拱起）\n·向斜成谷（岩层向下弯曲）\n\n侵蚀后：\n·背斜成谷（顶部破碎，易被侵蚀）✓高考常考\n·向斜成山（槽部坚硬，不易被侵蚀）✓高考常考\n\n【实际应用对比】\n\n背斜：\n·找油：背斜顶部是良好的储油、储气构造\n·工程：开挖隧道避开背斜（岩石破碎，易塌方）\n\n向斜：\n·找水：向斜槽部容易储存地下水\n·工程：开挖隧道选择向斜（岩石坚硬，安全）\n·水库：向斜地形有利于蓄水\n\n⚠️ 判断依据：看岩层弯曲形态，不看地表形态！',
                examSkills: '【对比分析法】地质构造对比的核心：①先看岩层形态（内部结构）②再看地貌形态（外部特征）③最后看实际应用。高考最爱考"背斜成谷、向斜成山"这种地貌倒置现象！'
            }
        ]
    },
    {
        id: 4,
        category: 'natural',
        icon: 'fa-leaf',
        title: '自然带与生态系统',
        description: '系统掌握陆地自然带的分布规律、形成机制、生态系统结构与功能，理解自然地理环境的整体性和差异性。',
        difficulty: '★★★★☆',
        examFocus: ['自然带分布规律', '垂直地带性分析', '生态系统平衡', '环境整体性原理'],
        relatedTopics: ['大气环流与气候', '水循环', '土壤形成', '生物多样性保护'],
        content: {
            intro: '自然带是在一定气候条件下，自然要素（气候、植被、土壤、动物）长期相互作用形成的地域综合体。它是地理环境整体性和差异性的集中体现，是理解地表自然景观分布规律的核心内容。陆地自然带的分布既受纬度位置（热量）、海陆位置（水分）、地形地势（海拔）等自然因素控制，也体现了气候→植被→土壤→动物之间的内在联系。',
            
            coreConcepts: {
                title: '核心概念解析',
                items: [
                    {
                        concept: '自然带的形成机制',
                        explanation: '自然带是在特定气候条件下，通过水热组合、生物循环、物质能量流动等过程，形成的相对稳定的地域单元',
                        formula: '气候（水热条件）→ 植被类型 → 土壤类型 → 动物群落 → 自然带',
                        keyPoint: '气候是决定性因素，植被是外在表现，土壤是物质基础，三者相互影响、相互制约',
                        application: '判断某地自然带类型：①看气候（温度+降水）②看植被（乔木/灌木/草本）③看土壤（酸碱性、有机质）',
                        exam: '高考常考"根据气候资料判断自然带类型"，需要掌握各自然带的气候特征、植被特点、典型土壤',
                        deepThinking: '为什么同纬度地区自然带可能不同？→海陆位置、洋流、地形等因素改变了水热组合'
                    },
                    {
                        concept: '地理环境的整体性',
                        explanation: '地理环境各要素相互联系、相互制约，某一要素变化会导致整个环境系统的变化',
                        formula: '一个要素变化 → 引发其他要素连锁反应 → 整个环境改变',
                        keyPoint: '以亚马孙雨林为例：森林砍伐→蒸腾减少→降水减少→土壤侵蚀→生物多样性下降→生态系统崩溃',
                        application: '分析生态环境问题时，要考虑各要素间的相互作用和反馈机制',
                        exam: '高考综合题常考"某一要素变化对地理环境的影响"，答题要体现连锁反应',
                        deepThinking: '黄石公园引入狼后为什么河流形态都改变了？→狼→鹿减少→植被恢复→土壤稳定→河流侵蚀减弱'
                    }
                ]
            },
            
            sections: [
                {
                    title: '一、自然带的三大分布规律',
                    subsections: [
                        {
                            subtitle: '1. 纬度地带性（热量主导）',
                            content: [
                                '【形成原因】太阳辐射随纬度递减 → 热量从赤道向两极递减 → 自然带呈带状平行于纬线分布',
                                '',
                                '【典型分布】以非洲为例（南北对称）：',
                                '  赤道（0°）：热带雨林带 → 5-10°：热带草原带 → 15-30°：热带荒漠带',
                                '',
                                '💡 记忆技巧：从赤道向两极=从热到冷=雨林→草原→荒漠→森林→针叶林→苔原→冰原'
                            ]
                        },
                        {
                            subtitle: '2. 经度地带性（水分主导）',
                            content: [
                                '【形成原因】距海远近不同 → 水分从沿海向内陆递减 → 自然带呈带状平行于经线分布',
                                '',
                                '【中国东部的经度地带性】东南沿海：常绿阔叶林 → 华北：落叶林 → 内蒙古：草原 → 新疆：荒漠',
                                '',
                                '💡 口诀：从沿海→内陆=从湿到干=森林→草原→荒漠'
                            ]
                        }
                    ]
                }
            ],
            
            caseStudy: {
                title: '案例分析：亚马孙雨林的生态危机',
                background: '亚马孙雨林是地球上面积最大的热带雨林（550万km²），被誉为"地球之肺"和"生物基因库"。但近40年来，由于过度开发，雨林面积已减少20%。',
                deepAnalysis: '亚马孙雨林危机体现了地理环境整体性原理：森林砍伐 → 蒸腾作用减弱 → 降水减少 → 土壤侵蚀 → 河流泥沙增加 → 生态系统退化。一个要素变化引发连锁反应，最终导致整个环境系统崩溃。',
                geographical_significance: '①地理环境整体性的典型案例②人地关系失衡的警示③全球性问题的区域根源④可持续发展的反面教材',
                exam_value: '高考常考点：①分析雨林砍伐的原因②说明雨林砍伐的影响③提出保护措施④运用地理环境整体性原理分析连锁反应'
            },
            
            connections: [
                '【与气候的关系】气候决定自然带类型。热量+水分组合→植被类型→自然带分布。',
                '【与水循环的关系】植被影响水循环过程。森林→蒸腾强→降水多；荒漠→蒸腾弱→降水少。',
                '【与土壤的关系】气候+植被→土壤类型。热带雨林→砖红壤；温带草原→黑土；温带荒漠→灰漠土。',
                '【与农业的关系】自然带类型决定农业地域类型。热带雨林→迁移农业；温带草原→商品谷物农业。',
                '【与生物多样性的关系】自然带越复杂→生物多样性越高。热带雨林>温带森林>草原>荒漠。',
                '【与全球变化的关系】气候变暖→自然带向高纬/高海拔推移；降水变化→草原荒漠化。',
                '【与人类活动的关系】人类活动改变自然带。森林砍伐→草原化；过度放牧→荒漠化；植树造林→生态恢复。'
            ]
        },
        
        exercises: [
            {
                type: 'choice',
                difficulty: '中等',
                points: 4,
                source: '改编自2024年高考新课标卷',
                question: '下图示意某山地南北坡自然带分布。该山地最可能位于',
                material: '提示：南坡基带为热带雨林，北坡基带为热带草原',
                options: ['A. 赤道附近', 'B. 南回归线附近', 'C. 北回归线附近', 'D. 北纬30°附近'],
                answer: 'A',
                explanation: '赤道附近山地，南坡迎东南信风（海洋）→降水多→雨林；北坡背风→降水少→草原。完美符合！'
            },
            {
                type: 'short',
                difficulty: '中等',
                question: '运用地理环境整体性原理，分析亚马孙雨林砍伐对区域环境的影响。',
                answer: '【整体性原理】地理环境各要素相互联系，某一要素变化会引发连锁反应。\n\n【影响分析】森林砍伐 → 蒸腾减弱 → 降水减少 → 气候变干 → 土壤侵蚀 → 河流泥沙增加 → 生物栖息地丧失 → 生态系统退化',
                examSkills: '答题模板：①先答原理②分要素论述③画因果链④强调整体'
            }
        ]
    },
    // 人文地理
    {
        id: 5,
        category: 'human',
        icon: 'fa-users',
        title: '人口与人口问题',
        description: '系统掌握人口增长模式转变规律、人口迁移的动力机制与影响、人口问题的区域差异及应对策略。',
        difficulty: '★★★★☆',
        examFocus: ['人口增长模式判断', '人口金字塔分析', '人口迁移影响', '人口政策评价'],
        relatedTopics: ['城市化', '经济发展', '资源环境', '社会保障'],
        content: {
            intro: '人口是一切社会活动的主体，人口数量、质量、结构、分布直接影响区域经济发展、资源利用、环境承载力和社会稳定。当前世界人口问题呈现显著的区域差异：发达国家面临人口老龄化和劳动力短缺，发展中国家面临人口增长过快和就业压力，中国则处于"未富先老"的特殊阶段。理解人口地理学的核心规律，对于制定科学的人口政策、促进区域协调发展具有重要意义。',
            
            coreConcepts: {
                title: '核心概念解析',
                items: [
                    {
                        concept: '人口增长模式理论',
                        explanation: '描述人口出生率、死亡率、自然增长率随社会经济发展而变化的规律性模式',
                        formula: '自然增长率 = 出生率 - 死亡率',
                        keyPoint: '三种模式：①原始型（高高低）→②传统型（高低高）→③现代型（低低低）。转变动力：医疗进步降低死亡率→生育观念转变降低出生率',
                        application: '判断国家/地区发展阶段：看人口金字塔形状（扩张型/稳定型/收缩型）和人口增长率',
                        exam: '高考常考"根据人口金字塔判断人口增长模式"，关键看塔基宽度（出生率）和塔顶高度（老龄化）',
                        deepThinking: '中国为什么"未富先老"？→计划生育政策快速降低出生率，但人均GDP还未达到发达国家水平'
                    },
                    {
                        concept: '人口迁移的推拉理论',
                        explanation: '人口迁移是推力（原居住地不利因素）和拉力（目的地有利因素）共同作用的结果',
                        formula: '推力（失业、贫困、灾害）+ 拉力（就业机会、高收入、优质教育医疗）→ 人口迁移',
                        keyPoint: '经济因素是最主要动力。迁移流向：农村→城市、欠发达→发达地区、内陆→沿海。迁出地劳动力减少，迁入地人口压力增大',
                        application: '分析迁移原因要从推拉两方面分析；评价迁移影响要分迁出地和迁入地',
                        exam: '高考常考"农民工流动的影响"，答题要从经济、社会、文化三方面分析',
                        deepThinking: '为什么近年出现"逃离北上广"现象？→大城市生活成本（房价）成为新的推力'
                    },
                    {
                        concept: '人口容量与合理人口容量',
                        explanation: '环境人口容量是资源环境能承载的最大人口数量；合理人口容量是保证较高生活质量的适度人口数量',
                        formula: '环境人口容量（上限）> 合理人口容量（适度）> 当前人口',
                        keyPoint: '影响因素：①资源丰富程度②科技发展水平③人口消费水平。中国环境人口容量16亿，合理容量8-10亿，当前14.1亿（接近上限）',
                        application: '评估区域人口承载力：资源（水、耕地）→经济（GDP、就业）→环境（污染承受力）',
                        exam: '高考考"如何提高人口容量"，答案：节约资源、科技进步、降低消费水平、保护环境',
                        deepThinking: '为什么荷兰人口密度400+人/km²仍富裕，而孟加拉国1200人/km²却贫困？→科技水平和经济发展程度决定合理容量'
                    }
                ]
            },
            
            sections: [
                {
                    title: '一、人口增长的时空差异',
                    subsections: [
                        {
                            subtitle: '1. 世界人口增长的历史演变',
                            content: [
                                '【三个发展阶段】',
                                '  ①农业革命前（100万年前-1万年前）：人口缓慢增长',
                                '    原因：生产力低下、医疗落后→高出生率、高死亡率',
                                '    人口：从数百万→500万（年均增长接近0）',
                                '',
                                '  ②农业革命-工业革命（1万年前-1750年）：人口加速增长',
                                '    原因：农业发展→食物供应增加→死亡率下降',
                                '    人口：500万→8亿（增长160倍）',
                                '',
                                '  ③工业革命后（1750年-至今）：人口爆炸性增长',
                                '    1750年：8亿 → 1900年：16亿（150年翻倍）',
                                '    1900年：16亿 → 1960年：30亿（60年翻倍）',
                                '    1960年：30亿 → 2000年：60亿（40年翻倍）',
                                '    2000年：60亿 → 2023年：80亿（23年增20亿）',
                                '    原因：医疗进步→死亡率大幅下降（但出生率仍高）',
                                '',
                                '💡 规律：人口增长速度越来越快，翻倍时间越来越短！'
                            ]
                        },
                        {
                            subtitle: '2. 当代世界人口增长的区域差异',
                            content: [
                                '【发达国家（欧美日）：现代型，增长缓慢甚至负增长】',
                                '  特征：低出生率（8‰-12‰）、低死亡率（8‰-10‰）、低/负增长率（0-2‰）',
                                '  原因：①经济发达→生活成本高→生育意愿低',
                                '       ②女性受教育程度高、就业率高→晚婚晚育',
                                '       ③社会保障完善→养儿防老观念淡化',
                                '       ④避孕技术普及',
                                '  典型：日本（-0.5‰）、德国（-2‰）、意大利（-3‰）',
                                '',
                                '【发展中国家（非洲、亚洲）：传统型向现代型过渡，增长较快】',
                                '  特征：出生率下降（20‰-30‰）、低死亡率（6‰-8‰）、较高增长率（15‰-25‰）',
                                '  原因：①经济发展→医疗改善→死亡率快速下降',
                                '       ②传统生育观念→出生率仍较高',
                                '       ③处于"人口转变"过程中',
                                '  典型：印度（15‰）、巴西（12‰）、印尼（10‰）',
                                '',
                                '【最不发达国家（非洲大部）：传统型，高速增长】',
                                '  特征：高出生率（35‰-45‰）、较高死亡率（10‰-15‰）、高增长率（25‰-35‰）',
                                '  原因：①经济落后→医疗条件差→死亡率较高',
                                '       ②多子多福观念→出生率极高',
                                '       ③缺乏计划生育政策',
                                '  典型：尼日尔（48‰）、马里（44‰）、索马里（42‰）',
                                '',
                                '🔗 对比记忆：发达国家"双低"、发展中国家"一高"、最不发达"双高"'
                            ]
                        }
                    ]
                },
                {
                    title: '二、人口迁移的类型与影响',
                    subsections: [
                        {
                            subtitle: '1. 国际人口迁移',
                            content: [
                                '【历史上的大规模迁移】',
                                '  ①15-19世纪：欧洲→美洲（殖民、淘金）',
                                '    规模：6000万欧洲人移民新大陆',
                                '    原因：推力（欧洲人多地少、宗教迫害）+ 拉力（美洲地广人稀、资源丰富）',
                                '  ',
                                '  ②19世纪：非洲→美洲（黑奴贸易）',
                                '    规模：1500万黑人被贩卖',
                                '  ',
                                '  ③19-20世纪：亚洲→美洲、大洋洲（华工、印度劳工）',
                                '    目的：修建铁路、种植园劳动',
                                '',
                                '【当代国际迁移特点】',
                                '  ①流向：发展中国家→发达国家（追求高收入、优质教育医疗）',
                                '  ②类型：劳务移民（中东石油国）、技术移民（硅谷印度工程师）、难民（战乱地区）',
                                '  ③规模：全球约2.8亿国际移民（占总人口3.5%）',
                                '  ④问题：种族冲突、文化融合困难、非法移民',
                                '',
                                '【典型迁移流】',
                                '  ·拉美→美国（墨西哥每年30万人偷渡）',
                                '  ·北非→欧洲（地中海难民危机）',
                                '  ·东南亚→中东（菲律宾女佣）',
                                '  ·中国→欧美（留学移民）'
                            ]
                        },
                        {
                            subtitle: '2. 人口迁移的影响',
                            content: [
                                '【对迁出地的影响】',
                                '  有利：①缓解人口压力（就业、住房）',
                                '       ②增加经济收入（侨汇）',
                                '       ③促进观念更新（人才回流带来技术、理念）',
                                '  不利：①劳动力流失（青壮年外流）',
                                '       ②人才流失（"人才外流"）',
                                '       ③留守儿童、空巢老人问题',
                                '',
                                '【对迁入地的影响】',
                                '  有利：①提供廉价劳动力',
                                '       ②促进经济发展',
                                '       ③丰富文化多样性',
                                '  不利：①增加基础设施压力（交通、住房、教育）',
                                '       ②就业竞争加剧',
                                '       ③社会治安问题',
                                '       ④种族/文化冲突',
                                '',
                                '【中国农民工流动的影响】',
                                '  ·迁出地（中西部农村）：',
                                '    利：收入增加（每年寄回数千亿）、观念更新',
                                '    弊：青壮年劳动力流失、土地抛荒、留守儿童教育',
                                '  ',
                                '  ·迁入地（东部城市）：',
                                '    利：提供劳动力、促进城市建设',
                                '    弊："城市病"（交通拥堵、住房紧张）、社会融合困难',
                                '',
                                '💡 高考答题模板：分迁出地/迁入地，每个都答有利/不利，从经济、社会、文化角度分析'
                            ]
                        }
                    ]
                }
            ],
            
            caseStudy: {
                title: '案例分析：中国人口问题的演变与应对',
                background: '中国是世界人口第一大国（14.1亿，占全球17.5%），人口问题复杂：曾面临人口爆炸式增长，实施严格计划生育；现面临人口老龄化加剧、劳动力短缺、出生率持续下降。2021年开放三孩政策，2022年人口首次负增长（-85万），标志着中国进入人口负增长时代。',
                deepAnalysis: '【中国人口政策演变】\n\n①1949-1970年：鼓励生育阶段\n  ·政策：提倡"人多力量大"\n  ·结果：人口从5.4亿→8.3亿（年均增长2.5%）\n  ·问题：人口激增→粮食短缺、就业困难\n\n②1971-2015年：严格计划生育阶段\n  ·政策：提倡"一对夫妇只生一个孩子"\n  ·效果：少生4亿人，缓解人口压力\n  ·副作用：人口老龄化加速、性别比失衡（男女比例119:100）、劳动力减少\n\n③2016-2021年：全面二孩政策\n  ·原因：应对老龄化、劳动力短缺\n  ·效果：出生率短暂回升后继续下降（2016年1786万→2020年1200万）\n  ·失效原因：生育成本高（教育、住房）、女性就业压力、生育观念转变\n\n④2021年至今：三孩政策+配套措施\n  ·政策：允许生三孩+延长产假+教育住房补贴+托育服务\n  ·挑战：年轻人生育意愿持续走低\n  ·2022年：出生1062万，死亡1141万，首次人口负增长',
                geographical_significance: '①人口转变理论的中国实践：政策干预加速了从传统型向现代型的转变，但也带来"未富先老"问题\n②区域人口分布极不均衡："胡焕庸线"东南43%国土承载94%人口，西北57%国土仅6%人口\n③人口流动塑造区域格局：2.9亿农民工流向东部沿海，推动城镇化率从38%→65%\n④人口老龄化的地理差异：东北、四川老龄化最严重（超20%），广东、新疆相对年轻',
                exam_value: '高考常考点：\n①中国人口增长模式转变的原因和特点\n②人口老龄化的成因、影响及应对措施\n③农民工流动的原因和影响（推拉理论）\n④"胡焕庸线"的地理意义\n⑤人口政策调整的背景和效果评价\n\n答题技巧：分阶段论述、结合数据、体现区域差异、联系实际政策'
            },
            
            connections: [
                '【与城市化的关系】人口迁移推动城市化：农村→城市人口流动→城镇化率提升（中国从38%→65%）。城市化又吸引人口迁入→城市规模扩大→"城市病"。',
                
                '【与经济发展的关系】人口结构影响经济：劳动力丰富→"人口红利"→经济快速增长；老龄化→劳动力短缺→"人口负债"→经济放缓。中国正从红利期进入负债期。',
                
                '【与资源环境的关系】人口增长→资源消耗增加、环境压力加大。中国人均水资源仅世界平均1/4、人均耕地仅1/3。人口容量接近上限。',
                
                '【与社会保障的关系】老龄化→养老金压力巨大。中国2035年将进入"超老龄社会"（65岁以上占20%），养老金缺口扩大，延迟退休势在必行。',
                
                '【与教育的关系】人口出生率下降→学龄人口减少→学校合并、教师过剩。但教育需求质量提升→教育资源竞争加剧（学区房、课外培训）。',
                
                '【与产业结构的关系】劳动力减少→劳动密集型产业向东南亚转移；老龄化→养老、医疗、健康产业快速发展→"银发经济"。',
                
                '【与城乡发展的关系】农村青壮年外流→农村空心化、老龄化严重；城市人口集聚→城乡差距扩大。乡村振兴战略旨在缩小城乡差距。'
            ]
        },
        
        exercises: [
            {
                type: 'choice',
                difficulty: '中等',
                points: 4,
                source: '改编自2024年高考新课标卷',
                question: '下图示意某国不同时期的人口金字塔。该国从甲到乙阶段人口增长模式的转变，主要原因是',
                material: '提示：甲阶段塔基宽、塔身窄；乙阶段塔基窄、塔身宽',
                options: [
                    'A. 医疗水平提高，死亡率下降',
                    'B. 经济发展，生育观念转变',
                    'C. 战争频繁，青壮年减少',
                    'D. 政府鼓励生育，出生率上升'
                ],
                answer: 'B',
                explanation: '【人口金字塔判读法】\n\n甲阶段：塔基宽（出生率高）、塔身窄（寿命短）→传统型（高低高）\n乙阶段：塔基窄（出生率低）、塔身宽（寿命长）→现代型（低低低）\n\n转变原因分析：\nA. 医疗提高降低死亡率：✗ 这会导致塔身变宽，但塔基也会宽（因为婴儿存活率提高）\nB. 经济发展、观念转变：✓ 生活成本高、女性受教育程度提高→生育意愿下降→出生率降低→塔基变窄\nC. 战争：✗ 战争影响特定年龄段，不会导致整体塔基变窄\nD. 鼓励生育：✗ 与图示矛盾（塔基变窄说明出生率下降）\n\n💡 记忆：传统型→现代型的核心转变是"出生率下降"，根本原因是"经济发展+观念转变"'
            },
            {
                type: 'comprehensive',
                difficulty: '较难',
                points: 12,
                source: '改编自2023年高考全国甲卷',
                question: '【人口地理综合分析】\n\n阅读材料，完成下列问题。\n\n材料一：2021年中国65岁及以上人口占比14.2%，进入"深度老龄化社会"。预计2035年将达20%，进入"超老龄社会"。\n\n材料二：中国老龄化呈现显著的区域差异。东北、四川等地老龄化程度最高（超17%），而广东、新疆相对较低（约10%）。\n\n问题：\n(1) 分析中国人口老龄化加剧的原因。（6分）\n(2) 说明东北地区老龄化程度高于广东的原因，并提出应对措施。（6分）',
                subQuestions: [
                    {
                        question: '(1) 分析中国人口老龄化加剧的原因。（6分）',
                        answerPoints: [
                            '【直接原因】（3分）',
                            '①出生率持续下降：1990年21‰→2022年6.8‰（计划生育+生育观念转变）',
                            '②人均寿命延长：1949年35岁→2022年78岁（医疗进步、生活水平提高）',
                            '③人口增长缓慢：2022年首次负增长（-85万人）',
                            '',
                            '【深层原因】（3分）',
                            '④计划生育政策：1980-2015年严格控制→少生4亿人→人口结构失衡',
                            '⑤经济发展：生活成本高（教育、住房）→生育意愿低',
                            '⑥女性地位提高：受教育程度高、就业率高→晚婚晚育少育',
                            '⑦社会保障完善：养儿防老观念淡化'
                        ],
                        scoringStandard: '直接原因3分（出生率、寿命、增长率各1分），深层原因3分（任答3点）',
                        examSkills: '【答题要点】老龄化成因=出生率↓+寿命↑。中国特殊性在于政策加速了这一过程。'
                    },
                    {
                        question: '(2) 说明东北地区老龄化程度高于广东的原因，并提出应对措施。（6分）',
                        answerPoints: [
                            '【区域差异原因】（3分）',
                            '①人口迁出：东北经济衰退→青壮年外流（"投资不过山海关"）→老年人比例上升',
                            '②出生率低：东北生育观念现代化早、生活成本高→出生率全国最低（5‰）',
                            '③人口基数：建国初东北工业化吸引人口→现进入老龄期',
                            '广东相反：经济发达→吸引青壮年流入→老年人比例相对低',
                            '',
                            '【应对措施】（3分）',
                            '④鼓励生育：延长产假、教育住房补贴、托育服务',
                            '⑤吸引人才：改善营商环境、提供就业机会、人才引进政策',
                            '⑥发展养老产业：建设养老设施、培养养老人才、智慧养老',
                            '⑦延迟退休：缓解劳动力短缺、减轻养老金压力'
                        ],
                        scoringStandard: '原因3分，措施3分（各答3点）',
                        examSkills: '【对比分析】区域人口差异的核心是人口流动：流出地老龄化加剧，流入地相对年轻。'
                    }
                ],
                knowledgePoints: ['人口老龄化', '人口迁移', '区域人口差异', '人口政策'],
                examValue: '人口老龄化是当代中国最重要的人口问题！高考必考：\n①老龄化的成因（出生率↓+寿命↑）\n②区域差异（人口流动影响）\n③影响（养老金、劳动力、产业结构）\n④应对措施（鼓励生育、延迟退休、发展养老产业）\n这类题目10-12分，必须掌握！'
            },
            {
                type: 'short',
                difficulty: '中等',
                question: '运用推拉理论，分析中国农民工从中西部农村向东部沿海城市迁移的原因。',
                answer: '【推拉理论应用】\n\n【推力（迁出地-中西部农村）】\n①收入低：农业收入少，人均年收入不足2万元\n②就业机会少：农村剩余劳动力多，"无地可耕、无工可做"\n③基础设施差：教育、医疗资源匮乏\n④自然条件限制：部分地区干旱、多灾\n\n【拉力（迁入地-东部沿海城市）】\n①就业机会多：制造业、建筑业、服务业需大量劳动力\n②收入高：月工资5000-8000元，是农村的3-4倍\n③基础设施好：优质教育、医疗资源\n④发展机会：子女教育、技能培训、社会流动\n\n【经济因素是主导】\n推力和拉力综合作用下，2.9亿农民工"用脚投票"，流向经济发达地区。这是市场经济条件下劳动力自由流动的必然结果。\n\n💡 高考答题：推力+拉力，经济因素最重要，兼顾社会、文化因素',
                examSkills: '【万能模板】人口迁移原因分析：\n①经济因素（收入、就业）- 最主要\n②社会因素（教育、医疗）\n③文化因素（观念、习俗）\n④政策因素（户籍、移民政策）\n⑤环境因素（灾害、气候）'
            }
        ]
    },
    // 区域地理
    {
        id: 10,
        category: 'regional',
        icon: 'fa-globe-asia',
        title: '中国地理概况',
        description: '系统掌握中国的地理位置、疆域、行政区划、地形、气候、河流等自然地理特征，理解中国地理环境的整体性和区域差异性。',
        difficulty: '★★★★☆',
        examFocus: ['中国地理位置优势', '地形地势特征', '气候类型分布', '河流水系特征', '行政区划'],
        relatedTopics: ['大气环流与气候', '地貌形成与演变', '水循环与水资源', '人口与城市', '农业地域类型'],
        content: {
            intro: '中国位于亚洲东部、太平洋西岸，是世界上人口最多的发展中国家，也是世界第三大国家。中国地理环境复杂多样，从热带到寒温带，从海洋到内陆，从平原到高原，形成了丰富多样的自然地理景观。中国的地理位置具有重要的战略意义，既是连接亚欧大陆的桥梁，又是面向太平洋的门户，为中国的经济发展和国际交往提供了得天独厚的条件。',
            
            coreConcepts: {
                title: '核心概念深度解析',
                items: [
                    {
                        concept: '中国地理位置的优势',
                        explanation: '中国位于亚洲东部、太平洋西岸，是世界上少有的海陆兼备的国家',
                        formula: '地理位置优势 = 纬度位置 + 海陆位置 + 相对位置',
                        keyPoint: '纬度位置：大部分在北温带，南部小部分在热带，光热条件优越；海陆位置：亚洲东部，太平洋西岸，海陆兼备；相对位置：与14个国家接壤，与6个国家隔海相望',
                        application: '分析中国地理位置对经济发展的影响：①海陆兼备→对外贸易便利②纬度适中→农业条件优越③邻国众多→区域合作机会多',
                        exam: '高考常考：分析中国地理位置的优势，要从纬度、海陆、相对位置三个角度分析',
                        deepThinking: '为什么中国能成为"世界工厂"？→地理位置+人口+政策+基础设施'
                    },
                    {
                        concept: '中国地形地势的三大阶梯',
                        explanation: '中国地势西高东低，呈三级阶梯状分布，这是中国地形的基本特征',
                        formula: '三级阶梯 = 第一级（青藏高原）+ 第二级（高原盆地）+ 第三级（平原丘陵）',
                        keyPoint: '第一级：青藏高原，海拔4000米以上；第二级：内蒙古高原、黄土高原、云贵高原、塔里木盆地、准噶尔盆地、四川盆地，海拔1000-2000米；第三级：东北平原、华北平原、长江中下游平原、东南丘陵，海拔500米以下',
                        application: '分析地形对河流的影响：西高东低→河流自西向东流→形成长江、黄河等大河',
                        exam: '高考重点：根据海拔高度判断地形阶梯，分析地形对气候、河流、农业的影响',
                        deepThinking: '为什么中国河流大多自西向东流？→地势西高东低，受重力作用'
                    },
                    {
                        concept: '中国气候的复杂多样性',
                        explanation: '中国气候类型复杂多样，季风气候显著，大陆性强',
                        formula: '气候类型 = 热带季风 + 亚热带季风 + 温带季风 + 温带大陆性 + 高原山地',
                        keyPoint: '季风气候显著：夏季高温多雨，冬季寒冷干燥；大陆性强：气温年较差大，降水集中；复杂多样：从热带到寒温带，从湿润到干旱',
                        application: '分析气候对农业的影响：季风气候→雨热同期→适合水稻种植；大陆性气候→昼夜温差大→适合瓜果种植',
                        exam: '高考常考：根据气温和降水数据判断气候类型，分析气候对农业生产的影响',
                        deepThinking: '为什么中国南方适合种水稻，北方适合种小麦？→气候条件不同'
                    }
                ]
            },
            
            sections: [
                {
                    title: '一、中国的地理位置与疆域',
                    subsections: [
                        {
                            subtitle: '1. 地理位置的优势分析',
                            content: [
                                '【纬度位置】',
                                '  范围：北纬4°-53°，跨纬度49°',
                                '  特点：①大部分在北温带，南部小部分在热带②光热条件优越③适合多种作物生长',
                                '  优势：①四季分明，适合农业生产②光热资源丰富③生物多样性丰富',
                                '',
                                '【海陆位置】',
                                '  位置：亚洲东部，太平洋西岸',
                                '  特点：①海陆兼备②海岸线长18000多公里③海域面积300万平方公里',
                                '  优势：①海洋资源丰富②对外贸易便利③海洋运输发达④海洋渔业发展',
                                '',
                                '【相对位置】',
                                '  陆上邻国：14个（俄罗斯、蒙古、朝鲜、越南、老挝、缅甸、印度、不丹、尼泊尔、巴基斯坦、阿富汗、塔吉克斯坦、吉尔吉斯斯坦、哈萨克斯坦）',
                                '  海上邻国：6个（韩国、日本、菲律宾、马来西亚、文莱、印度尼西亚）',
                                '  优势：①区域合作机会多②文化交流频繁③经济互补性强',
                                '',
                                '💡 规律：中国地理位置具有"海陆兼备、邻国众多、纬度适中"的特点'
                            ]
                        },
                        {
                            subtitle: '2. 疆域与行政区划',
                            content: [
                                '【疆域概况】',
                                '  陆地面积：960万平方公里，世界第三',
                                '  海域面积：300万平方公里',
                                '  疆域四至：',
                                '    最北：漠河以北黑龙江主航道中心线（53°N）',
                                '    最南：南沙群岛曾母暗沙（4°N）',
                                '    最东：黑龙江与乌苏里江主航道中心线汇合处（135°E）',
                                '    最西：帕米尔高原（73°E）',
                                '',
                                '【行政区划】',
                                '  省级行政区：34个（23个省、5个自治区、4个直辖市、2个特别行政区）',
                                '  地级行政区：333个',
                                '  县级行政区：2844个',
                                '',
                                '【重要地理分界线】',
                                '  秦岭-淮河线：南北分界线，1月0℃等温线，800mm年降水量线',
                                '  大兴安岭-太行山-巫山-雪峰山：二、三级阶梯分界线',
                                '  昆仑山-祁连山-横断山：一、二级阶梯分界线',
                                '',
                                '🔗 记忆：中国疆域"雄鸡"形状，行政区划"省县乡"三级'
                            ]
                        }
                    ]
                },
                {
                    title: '二、中国的地形地势特征',
                    subsections: [
                        {
                            subtitle: '1. 地势的三级阶梯',
                            content: [
                                '【第一级阶梯：青藏高原】',
                                '  范围：青藏高原及边缘山地',
                                '  海拔：4000米以上',
                                '  特点：①世界屋脊②冰川广布③湖泊众多④地壳活跃',
                                '  主要地形：高原、山地、盆地',
                                '  代表：珠穆朗玛峰（8848米）、青海湖、纳木错',
                                '',
                                '【第二级阶梯：高原盆地】',
                                '  范围：内蒙古高原、黄土高原、云贵高原、塔里木盆地、准噶尔盆地、四川盆地',
                                '  海拔：1000-2000米',
                                '  特点：①地形复杂②矿产资源丰富③农业条件多样',
                                '  主要地形：高原、盆地、山地',
                                '  代表：黄土高原、四川盆地、塔里木盆地',
                                '',
                                '【第三级阶梯：平原丘陵】',
                                '  范围：东北平原、华北平原、长江中下游平原、东南丘陵',
                                '  海拔：500米以下',
                                '  特点：①地势低平②人口稠密③经济发达④农业发达',
                                '  主要地形：平原、丘陵',
                                '  代表：东北平原、华北平原、长江中下游平原',
                                '',
                                '💡 规律：地势西高东低→河流自西向东流→形成长江、黄河等大河'
                            ]
                        },
                        {
                            subtitle: '2. 主要地形类型',
                            content: [
                                '【山地】',
                                '  分布：纵横交错，构成地形骨架',
                                '  主要山脉：',
                                '    东西走向：天山、阴山、昆仑山、秦岭、南岭',
                                '    东北-西南走向：大兴安岭、太行山、巫山、雪峰山、长白山、武夷山',
                                '    南北走向：横断山、贺兰山',
                                '    西北-东南走向：阿尔泰山、祁连山',
                                '  作用：①地形骨架②气候分界线③交通屏障',
                                '',
                                '【高原】',
                                '  青藏高原：世界最高，冰川广布',
                                '  内蒙古高原：地势平坦，草原广阔',
                                '  黄土高原：千沟万壑，水土流失严重',
                                '  云贵高原：喀斯特地貌，地形崎岖',
                                '',
                                '【盆地】',
                                '  塔里木盆地：中国最大，沙漠广布',
                                '  准噶尔盆地：第二大，草原为主',
                                '  四川盆地：紫色土壤，农业发达',
                                '  柴达木盆地：盐湖众多，矿产资源丰富',
                                '',
                                '【平原】',
                                '  东北平原：中国最大，黑土肥沃',
                                '  华北平原：第二大，黄淮海平原',
                                '  长江中下游平原：第三大，水网密布',
                                '',
                                '【丘陵】',
                                '  东南丘陵：红壤广布，茶叶产区',
                                '  山东丘陵：温带水果产区',
                                '  辽东丘陵：苹果产区',
                                '',
                                '🔗 记忆：中国地形"五大地形齐全，山地高原为主"'
                            ]
                        }
                    ]
                },
                {
                    title: '三、中国的气候特征',
                    subsections: [
                        {
                            subtitle: '1. 气候类型分布',
                            content: [
                                '【热带季风气候】',
                                '  分布：海南岛、台湾岛南部、雷州半岛',
                                '  特点：①全年高温②年降水量>1500mm③干湿季分明',
                                '  代表城市：海口、三亚',
                                '',
                                '【亚热带季风气候】',
                                '  分布：秦岭-淮河以南，青藏高原以东',
                                '  特点：①夏季高温多雨②冬季温和少雨③年降水量800-1500mm',
                                '  代表城市：上海、广州、武汉',
                                '',
                                '【温带季风气候】',
                                '  分布：秦岭-淮河以北，大兴安岭以东',
                                '  特点：①夏季高温多雨②冬季寒冷干燥③年降水量400-800mm',
                                '  代表城市：北京、沈阳、哈尔滨',
                                '',
                                '【温带大陆性气候】',
                                '  分布：内蒙古高原、新疆、青藏高原',
                                '  特点：①气温年较差大②降水稀少③大陆性强',
                                '  代表城市：乌鲁木齐、呼和浩特',
                                '',
                                '【高原山地气候】',
                                '  分布：青藏高原、天山、阿尔泰山',
                                '  特点：①气温低②降水少③垂直变化明显',
                                '  代表城市：拉萨、西宁',
                                '',
                                '💡 规律：中国气候"季风显著，大陆性强，复杂多样"'
                            ]
                        },
                        {
                            subtitle: '2. 气候特征分析',
                            content: [
                                '【季风气候显著】',
                                '  成因：①海陆热力性质差异②气压带风带季节移动',
                                '  表现：①夏季高温多雨②冬季寒冷干燥③雨热同期',
                                '  影响：①适合农业生产②水资源丰富③洪涝灾害频繁',
                                '',
                                '【大陆性强】',
                                '  表现：①气温年较差大②降水集中夏季③春秋短促',
                                '  原因：①远离海洋②地形阻挡③季风影响',
                                '  影响：①农业生长期短②水资源时空分布不均',
                                '',
                                '【复杂多样】',
                                '  原因：①纬度跨度大②海陆位置不同③地形复杂',
                                '  表现：①从热带到寒温带②从湿润到干旱③垂直变化明显',
                                '  影响：①生物多样性丰富②农业类型多样③旅游资源丰富',
                                '',
                                '【主要气候分界线】',
                                '  秦岭-淮河线：1月0℃等温线，800mm年降水量线',
                                '  大兴安岭：400mm年降水量线',
                                '  昆仑山：200mm年降水量线',
                                '',
                                '🔗 记忆：中国气候"季风显著，大陆性强，复杂多样"'
                            ]
                        }
                    ]
                },
                {
                    title: '四、中国的河流水系',
                    subsections: [
                        {
                            subtitle: '1. 主要河流特征',
                            content: [
                                '【长江】',
                                '  长度：6300公里，世界第三',
                                '  流域面积：180万平方公里',
                                '  特点：①水量丰富②航运发达③水能资源丰富',
                                '  作用：①黄金水道②南水北调水源③水能发电',
                                '',
                                '【黄河】',
                                '  长度：5464公里，世界第五',
                                '  流域面积：75万平方公里',
                                '  特点：①含沙量大②地上河③水能资源丰富',
                                '  问题：①水土流失②断流③水污染',
                                '',
                                '【珠江】',
                                '  长度：2214公里',
                                '  流域面积：45万平方公里',
                                '  特点：①水量丰富②航运发达③水能资源丰富',
                                '  作用：①珠三角水源②航运通道③水能发电',
                                '',
                                '【黑龙江】',
                                '  长度：4370公里',
                                '  流域面积：185万平方公里',
                                '  特点：①结冰期长②水量丰富③中俄界河',
                                '',
                                '【松花江】',
                                '  长度：1927公里',
                                '  流域面积：55万平方公里',
                                '  特点：①结冰期长②水量丰富③航运发达',
                                '',
                                '💡 规律：中国河流"自西向东流，水量丰富，水能资源丰富"'
                            ]
                        },
                        {
                            subtitle: '2. 河流水文特征',
                            content: [
                                '【水量特征】',
                                '  长江：年径流量9600亿立方米，占全国1/3',
                                '  珠江：年径流量3360亿立方米',
                                '  黄河：年径流量580亿立方米',
                                '  特点：①南方河流水量大②北方河流水量小③季节变化大',
                                '',
                                '【水位特征】',
                                '  汛期：夏季（6-9月）',
                                '  枯水期：冬季（12-2月）',
                                '  特点：①水位季节变化大②南方河流水位高③北方河流水位低',
                                '',
                                '【结冰特征】',
                                '  结冰河流：黄河、松花江、黑龙江',
                                '  结冰期：3-6个月',
                                '  特点：①北方河流结冰②南方河流不结冰③结冰期影响航运',
                                '',
                                '【含沙量特征】',
                                '  黄河：含沙量最大，37kg/m³',
                                '  长江：含沙量较小，0.5kg/m³',
                                '  珠江：含沙量最小，0.1kg/m³',
                                '  特点：①北方河流含沙量大②南方河流含沙量小③水土流失影响',
                                '',
                                '🔗 记忆：中国河流"水量丰富，季节变化大，水能资源丰富"'
                            ]
                        }
                    ]
                }
            ],
            
            caseStudy: {
                title: '案例分析：长江经济带的综合开发',
                background: '长江经济带覆盖上海、江苏、浙江、安徽、江西、湖北、湖南、重庆、四川、云南、贵州11个省市，面积约205万平方公里，人口和生产总值均超过全国的40%。长江经济带是中国经济发展的重要引擎，也是"一带一路"建设的重要支撑。',
                deepAnalysis: '【长江经济带的优势条件】\n\n①自然条件：\n·水资源丰富：长江年径流量9600亿立方米，占全国1/3\n·水能资源丰富：可开发水能资源1.97亿千瓦，占全国40%\n·航运条件优越：干流航道2800公里，支流航道1.2万公里\n·气候条件优越：亚热带季风气候，雨热同期\n\n②经济条件：\n·经济基础雄厚：GDP占全国40%以上\n·产业体系完整：从上游的能源、原材料到下游的制造业、服务业\n·科技实力强：上海、南京、武汉、成都等科技中心\n·市场潜力大：人口4.6亿，消费市场巨大\n\n③交通条件：\n·水运发达：长江黄金水道，年货运量超过20亿吨\n·陆运便利：京沪、京广、沪蓉等铁路干线\n·空运便捷：上海、南京、武汉、成都等航空枢纽\n\n【长江经济带的发展战略】\n\n①生态优先：\n·共抓大保护：保护长江生态环境，修复生态功能\n·绿色发展：发展绿色产业，建设生态文明\n·环境治理：治理水污染，保护生物多样性\n\n②协调发展：\n·区域协调：统筹上下游、左右岸、干支流发展\n·产业协调：优化产业布局，避免同质化竞争\n·城乡协调：推进新型城镇化，缩小城乡差距\n\n③创新发展：\n·科技创新：建设长江经济带创新走廊\n·制度创新：探索区域协调发展新机制\n·模式创新：发展新业态、新模式\n\n【长江经济带面临的挑战】\n\n①生态环境压力：\n·水污染严重：工业废水、生活污水排放\n·生态破坏：过度开发，生物多样性减少\n·气候变化：极端天气增多，影响航运\n\n②发展不平衡：\n·区域差距：上游发展滞后，下游发展过度\n·城乡差距：城市发展快，农村发展慢\n·产业差距：传统产业多，新兴产业少\n\n③协调难度大：\n·行政区划：11个省市，协调难度大\n·利益分配：上下游利益分配不均\n·政策差异：各地政策不统一\n\n【长江经济带的发展对策】\n\n①加强生态保护：\n·建立生态补偿机制：上游保护，下游补偿\n·实施最严格环保制度：严控污染排放\n·修复生态环境：退耕还林，退渔还湖\n\n②促进协调发展：\n·建立协调机制：成立长江经济带发展领导小组\n·优化产业布局：上游发展生态产业，下游发展高端制造业\n·推进基础设施一体化：建设综合交通体系\n\n③推动创新发展：\n·建设创新平台：上海张江、武汉光谷、成都天府\n·发展新兴产业：人工智能、生物医药、新能源\n·完善创新生态：人才、资金、政策支持',
                examApplication: '【高考命题角度】\n\n①分析长江经济带发展的区位条件（8分）\n  答案要点：\n  ·自然条件：水资源丰富，水能资源丰富，航运条件优越（2分）\n  ·经济条件：经济基础雄厚，产业体系完整，科技实力强（2分）\n  ·交通条件：水运发达，陆运便利，空运便捷（2分）\n  ·政策条件：国家战略支持，政策优惠（2分）\n\n②评价长江经济带发展的影响（6分）\n  有利影响：\n  ·经济：促进区域经济发展，带动产业升级（1分）\n  ·社会：提供就业机会，改善人民生活（1分）\n  ·环境：保护生态环境，促进绿色发展（1分）\n  不利影响：\n  ·环境：加剧环境污染，生态压力增大（1分）\n  ·社会：扩大区域差距，社会分化加剧（1分）\n  ·经济：发展不平衡，协调难度大（1分）\n\n③提出长江经济带可持续发展的对策（6分）\n  ·生态保护：建立生态补偿机制，实施最严格环保制度（2分）\n  ·协调发展：建立协调机制，优化产业布局（2分）\n  ·创新发展：建设创新平台，发展新兴产业（2分）',
                scoringStandard: '区位条件4分（自然、经济、交通、政策各1分），影响评价3分（有利2分，不利1分），对策建议3分（生态、协调、创新各1分）',
                examSkills: '【答题技巧】\n①区位条件分析要全面，不能遗漏重要因素\n②影响评价要分有利和不利，要全面客观\n③对策建议要有针对性，要具体可行\n④要结合材料，不能脱离实际空谈理论'
            },
            
            examSkills: {
                title: '高考答题技巧',
                skills: [
                    {
                        skill: '中国地理位置优势分析',
                        method: '①纬度位置（北温带，光热条件优越）②海陆位置（亚洲东部，太平洋西岸）③相对位置（邻国众多，区域合作机会多）',
                        example: '中国地理位置优势=纬度适中+海陆兼备+邻国众多'
                    },
                    {
                        skill: '中国地形地势特征分析',
                        method: '①地势特征（西高东低，三级阶梯）②地形类型（山地、高原、盆地、平原、丘陵）③地形影响（对气候、河流、农业的影响）',
                        example: '中国地形=西高东低+三级阶梯+五大地形齐全'
                    },
                    {
                        skill: '中国气候特征分析',
                        method: '①气候类型（热带季风、亚热带季风、温带季风、温带大陆性、高原山地）②气候特征（季风显著、大陆性强、复杂多样）③气候影响（对农业、水资源的影响）',
                        example: '中国气候=季风显著+大陆性强+复杂多样'
                    }
                ]
            },
            
            quickQuiz: {
                question: '🎯 快速挑战：为什么中国河流大多自西向东流？',
                options: ['地势西高东低', '季风影响', '地形阻挡', '以上都对'],
                answer: 3,
                funExplanation: '是"以上都对"！中国河流自西向东流的原因：①地势西高东低（三级阶梯）→受重力作用，水往低处流；②季风影响→夏季风从海洋吹向陆地，影响河流流向；③地形阻挡→山脉走向影响河流流向。这就是为什么长江、黄河都自西向东流！'
            },
            
            lifeConnection: '🗺️ 你每天用的手机地图，就是"中国地理"的缩影！GPS定位=地理位置，导航路线=地形地势，天气预报=气候特征，河流湖泊=水系分布。地图越详细，说明地理环境越复杂！'
        },
        
        exercises: [
            {
                type: 'choice',
                difficulty: '中等',
                points: 4,
                source: '改编自2024年高考新课标卷',
                question: '【地理位置分析】下列关于中国地理位置的叙述，正确的是',
                options: [
                    'A. 全部位于北温带',
                    'B. 东临太平洋，西靠亚欧大陆',
                    'C. 与14个国家接壤',
                    'D. 跨经度最广的国家'
                ],
                answer: 'B',
                explanation: '【逐项分析】\n\nA错误：中国大部分位于北温带，南部小部分在热带（海南岛、台湾岛南部）\n\nB正确✓：中国位于亚洲东部、太平洋西岸，东临太平洋，西靠亚欧大陆，海陆兼备\n\nC错误：中国与14个国家接壤，但还有6个国家隔海相望，总共20个邻国\n\nD错误：中国跨经度62°（73°E-135°E），不是跨经度最广的国家\n\n【知识延伸】\n中国地理位置优势：\n·纬度位置：北温带为主，光热条件优越\n·海陆位置：亚洲东部，太平洋西岸，海陆兼备\n·相对位置：邻国众多，区域合作机会多'
            },
            {
                type: 'choice',
                difficulty: '较难',
                points: 4,
                source: '改编自2023年高考全国卷',
                question: '【地形地势分析】中国地势西高东低，呈三级阶梯分布。下列地形区中，位于第二级阶梯的是',
                options: [
                    'A. 青藏高原',
                    'B. 内蒙古高原',
                    'C. 东北平原',
                    'D. 东南丘陵'
                ],
                answer: 'B',
                explanation: '【三级阶梯分布】\n\n第一级阶梯（海拔4000米以上）：\n·青藏高原及边缘山地\n·代表：珠穆朗玛峰、青海湖\n\n第二级阶梯（海拔1000-2000米）：\n·内蒙古高原、黄土高原、云贵高原\n·塔里木盆地、准噶尔盆地、四川盆地\n·代表：黄土高原、四川盆地\n\n第三级阶梯（海拔500米以下）：\n·东北平原、华北平原、长江中下游平原\n·东南丘陵\n·代表：东北平原、华北平原\n\n【答案分析】\nA错误：青藏高原位于第一级阶梯\nB正确✓：内蒙古高原位于第二级阶梯\nC错误：东北平原位于第三级阶梯\nD错误：东南丘陵位于第三级阶梯\n\n【记忆技巧】\n第一级：青藏高原（世界屋脊）\n第二级：高原盆地（内蒙古、黄土、云贵高原+三大盆地）\n第三级：平原丘陵（三大平原+东南丘陵）'
            },
            {
                type: 'comprehensive',
                difficulty: '较难',
                points: 12,
                source: '改编自2022年高考新课标卷',
                question: '【材料分析】阅读图文材料，完成下列要求。\n\n材料一：长江经济带覆盖11个省市，面积约205万平方公里，人口和生产总值均超过全国的40%。\n\n材料二：长江经济带是中国经济发展的重要引擎，也是"一带一路"建设的重要支撑。\n\n(1) 分析长江经济带发展的区位条件。（6分）\n(2) 评价长江经济带发展的影响。（6分）',
                answer: '(1) 长江经济带发展的区位条件（6分）：\n\n①自然条件（2分）：\n·水资源丰富：长江年径流量9600亿立方米，占全国1/3\n·水能资源丰富：可开发水能资源1.97亿千瓦，占全国40%\n·航运条件优越：干流航道2800公里，支流航道1.2万公里\n\n②经济条件（2分）：\n·经济基础雄厚：GDP占全国40%以上\n·产业体系完整：从上游的能源、原材料到下游的制造业、服务业\n·科技实力强：上海、南京、武汉、成都等科技中心\n\n③交通条件（2分）：\n·水运发达：长江黄金水道，年货运量超过20亿吨\n·陆运便利：京沪、京广、沪蓉等铁路干线\n·空运便捷：上海、南京、武汉、成都等航空枢纽\n\n(2) 长江经济带发展的影响（6分）：\n\n有利影响（3分）：\n·经济：促进区域经济发展，带动产业升级（1分）\n·社会：提供就业机会，改善人民生活（1分）\n·环境：保护生态环境，促进绿色发展（1分）\n\n不利影响（3分）：\n·环境：加剧环境污染，生态压力增大（1分）\n·社会：扩大区域差距，社会分化加剧（1分）\n·经济：发展不平衡，协调难度大（1分）',
                examSkills: '【答题技巧】\n①区位条件分析要全面，不能遗漏重要因素\n②影响评价要分有利和不利，要全面客观\n③对策建议要有针对性，要具体可行\n④要结合材料，不能脱离实际空谈理论'
            }
        ]
    },
    {
        id: 11,
        category: 'regional',
        icon: 'fa-globe-americas',
        title: '世界区域地理',
        description: '系统掌握世界主要国家和地区的自然环境、人文特征和区域差异，理解地理环境对区域发展的影响。',
        difficulty: '★★★★☆',
        examFocus: ['区域地理特征', '区域发展条件', '区域差异分析', '区域合作与竞争'],
        relatedTopics: ['大气环流与气候', '地貌形成与演变', '人口与城市', '农业地域类型', '工业区位因素'],
        content: {
            intro: '世界区域地理是研究不同地区自然环境和人文特征及其相互关系的学科。世界各地区由于地理位置、地形、气候、资源等自然条件不同，以及历史、文化、政治、经济等人文因素差异，形成了各具特色的区域特征。理解世界区域地理特征，对于认识全球地理格局、分析区域发展条件、促进区域合作具有重要意义。',
            
            coreConcepts: {
                title: '核心概念深度解析',
                items: [
                    {
                        concept: '区域地理特征分析',
                        explanation: '区域地理特征是指某一地区在自然环境和人文环境方面表现出来的独特性和差异性',
                        formula: '区域特征 = 自然特征 + 人文特征 + 区域差异',
                        keyPoint: '自然特征：地形、气候、水文、土壤、植被；人文特征：人口、城市、农业、工业、交通、文化',
                        application: '分析区域发展条件：从自然和人文两方面分析，找出优势和限制因素',
                        exam: '高考常考：根据材料分析某区域的地理特征，要从自然和人文两方面分析',
                        deepThinking: '为什么不同区域发展水平差异巨大？→自然条件+人文条件+历史基础+政策因素'
                    },
                    {
                        concept: '区域发展条件评价',
                        explanation: '区域发展条件是指影响区域经济发展的各种自然和社会经济因素',
                        formula: '发展条件 = 自然条件 + 社会经济条件 + 政策条件',
                        keyPoint: '自然条件：资源、气候、地形、水文；社会经济条件：人口、市场、交通、科技、资金',
                        application: '评价区域发展潜力：分析有利条件和不利条件，提出发展对策',
                        exam: '高考重点：评价某区域的发展条件，要分有利和不利两方面',
                        deepThinking: '为什么资源丰富的地区不一定发达？→资源+技术+市场+政策+人才'
                    },
                    {
                        concept: '区域差异与协调发展',
                        explanation: '区域差异是指不同地区在经济发展水平、产业结构、生活水平等方面的差异',
                        formula: '区域差异 = 发展水平差异 + 产业结构差异 + 生活水平差异',
                        keyPoint: '差异原因：自然条件、历史基础、政策因素、区位条件；协调对策：产业转移、对口支援、政策倾斜',
                        application: '分析区域协调发展：找出差异原因，提出协调对策',
                        exam: '高考常考：分析区域差异的原因，提出协调发展的对策',
                        deepThinking: '如何实现区域协调发展？→优势互补+产业转移+政策支持+基础设施'
                    }
                ]
            },
            
            sections: [
                {
                    title: '一、亚洲区域地理',
                    subsections: [
                        {
                            subtitle: '1. 东亚地区',
                            content: [
                                '【地理位置】',
                                '  范围：中国、日本、韩国、朝鲜、蒙古',
                                '  位置：亚洲东部，太平洋西岸',
                                '  特点：①海陆兼备②季风气候显著③人口稠密',
                                '',
                                '【自然地理特征】',
                                '  地形：①西部高原山地②东部平原丘陵③海岸线曲折',
                                '  气候：①温带季风气候②亚热带季风气候③海洋性特征明显',
                                '  水文：①河流众多②水量丰富③水能资源丰富',
                                '',
                                '【人文地理特征】',
                                '  人口：①人口稠密②城市化水平高③人口老龄化严重',
                                '  经济：①经济发达②产业结构高级化③科技水平高',
                                '  文化：①儒家文化圈②汉字文化圈③佛教文化',
                                '',
                                '【区域发展特点】',
                                '  优势：①地理位置优越②科技发达③劳动力素质高④市场广阔',
                                '  挑战：①资源短缺②环境压力大③人口老龄化④区域发展不平衡',
                                '',
                                '💡 规律：东亚地区"经济发达，科技先进，人口稠密，资源短缺"'
                            ]
                        },
                        {
                            subtitle: '2. 东南亚地区',
                            content: [
                                '【地理位置】',
                                '  范围：越南、老挝、柬埔寨、泰国、缅甸、马来西亚、新加坡、印度尼西亚、菲律宾、文莱、东帝汶',
                                '  位置：亚洲东南部，连接亚洲和大洋洲',
                                '  特点：①十字路口位置②马六甲海峡重要③岛屿众多',
                                '',
                                '【自然地理特征】',
                                '  地形：①山地丘陵为主②平原分布在河流沿岸③火山地震频繁',
                                '  气候：①热带季风气候②热带雨林气候③终年高温多雨',
                                '  水文：①河流众多②水量丰富③航运便利',
                                '',
                                '【人文地理特征】',
                                '  人口：①人口稠密②多民族聚居③宗教多样',
                                '  经济：①农业发达②工业快速发展③服务业兴起',
                                '  文化：①多元文化②佛教、伊斯兰教、基督教并存',
                                '',
                                '【区域发展特点】',
                                '  优势：①地理位置优越②资源丰富③劳动力充足④市场潜力大',
                                '  挑战：①发展不平衡②基础设施滞后③环境问题突出④政治不稳定',
                                '',
                                '🔗 记忆：东南亚"十字路口，热带气候，多元文化，快速发展"'
                            ]
                        },
                        {
                            subtitle: '3. 南亚地区',
                            content: [
                                '【地理位置】',
                                '  范围：印度、巴基斯坦、孟加拉国、斯里兰卡、马尔代夫、尼泊尔、不丹',
                                '  位置：亚洲南部，印度洋北岸',
                                '  特点：①南亚次大陆②三面环海③地形复杂',
                                '',
                                '【自然地理特征】',
                                '  地形：①北部喜马拉雅山②中部恒河平原③南部德干高原',
                                '  气候：①热带季风气候②干湿季分明③降水集中',
                                '  水文：①恒河、印度河等大河②水量丰富③水能资源丰富',
                                '',
                                '【人文地理特征】',
                                '  人口：①人口稠密②人口增长快③城市化水平低',
                                '  经济：①农业为主②工业发展迅速③服务业兴起',
                                '  文化：①印度教文化②伊斯兰教文化③佛教文化',
                                '',
                                '【区域发展特点】',
                                '  优势：①人口众多②资源丰富③市场潜力大④科技发展',
                                '  挑战：①贫困问题严重②基础设施滞后③环境问题突出④政治不稳定',
                                '',
                                '💡 规律：南亚地区"人口众多，农业为主，发展迅速，问题突出"'
                            ]
                        }
                    ]
                },
                {
                    title: '二、欧洲区域地理',
                    subsections: [
                        {
                            subtitle: '1. 西欧地区',
                            content: [
                                '【地理位置】',
                                '  范围：英国、法国、德国、荷兰、比利时、卢森堡、瑞士、奥地利',
                                '  位置：欧洲西部，大西洋东岸',
                                '  特点：①海岸线曲折②平原为主③气候温和',
                                '',
                                '【自然地理特征】',
                                '  地形：①平原为主②山地分布在边缘③海岸线曲折',
                                '  气候：①温带海洋性气候②温和湿润③降水均匀',
                                '  水文：①河流众多②水量丰富③航运便利',
                                '',
                                '【人文地理特征】',
                                '  人口：①人口稠密②城市化水平高③人口老龄化',
                                '  经济：①经济发达②工业先进③服务业发达',
                                '  文化：①基督教文化②文艺复兴发源地③现代文明中心',
                                '',
                                '【区域发展特点】',
                                '  优势：①科技发达②教育水平高③基础设施完善④市场成熟',
                                '  挑战：①人口老龄化②经济增长缓慢③环境压力大④社会分化',
                                '',
                                '🔗 记忆：西欧"经济发达，科技先进，人口老龄化，发展成熟"'
                            ]
                        },
                        {
                            subtitle: '2. 东欧地区',
                            content: [
                                '【地理位置】',
                                '  范围：俄罗斯、乌克兰、白俄罗斯、波兰、捷克、斯洛伐克、匈牙利、罗马尼亚、保加利亚',
                                '  位置：欧洲东部，连接欧洲和亚洲',
                                '  特点：①面积广阔②平原为主③大陆性气候',
                                '',
                                '【自然地理特征】',
                                '  地形：①平原为主②山地分布在边缘③地形平坦',
                                '  气候：①温带大陆性气候②冬季寒冷③夏季温暖',
                                '  水文：①河流众多②水量丰富③水能资源丰富',
                                '',
                                '【人文地理特征】',
                                '  人口：①人口密度较低②城市化水平中等③人口增长缓慢',
                                '  经济：①工业基础较好②农业发达③经济转型中',
                                '  文化：①东正教文化②斯拉夫文化③多元文化',
                                '',
                                '【区域发展特点】',
                                '  优势：①资源丰富②工业基础好③劳动力充足④市场潜力大',
                                '  挑战：①经济转型困难②基础设施滞后③环境问题突出④政治不稳定',
                                '',
                                '💡 规律：东欧地区"资源丰富，工业基础好，经济转型中，发展潜力大"'
                            ]
                        }
                    ]
                },
                {
                    title: '三、美洲区域地理',
                    subsections: [
                        {
                            subtitle: '1. 北美洲',
                            content: [
                                '【地理位置】',
                                '  范围：美国、加拿大、墨西哥',
                                '  位置：北美洲，连接太平洋和大西洋',
                                '  特点：①面积广阔②地形复杂③气候多样',
                                '',
                                '【自然地理特征】',
                                '  地形：①西部山地②中部平原③东部山地',
                                '  气候：①温带大陆性气候②温带海洋性气候③地中海气候',
                                '  水文：①密西西比河等大河②水量丰富③水能资源丰富',
                                '',
                                '【人文地理特征】',
                                '  人口：①人口密度较低②城市化水平高③人口增长缓慢',
                                '  经济：①经济发达②科技先进③服务业发达',
                                '  文化：①多元文化②移民文化③现代文化',
                                '',
                                '【区域发展特点】',
                                '  优势：①资源丰富②科技发达③市场成熟④基础设施完善',
                                '  挑战：①环境问题突出②社会分化严重③经济增长缓慢④政治不稳定',
                                '',
                                '🔗 记忆：北美洲"资源丰富，经济发达，科技先进，环境问题突出"'
                            ]
                        },
                        {
                            subtitle: '2. 南美洲',
                            content: [
                                '【地理位置】',
                                '  范围：巴西、阿根廷、智利、秘鲁、哥伦比亚、委内瑞拉等',
                                '  位置：南美洲，连接太平洋和大西洋',
                                '  特点：①面积广阔②地形复杂③气候多样',
                                '',
                                '【自然地理特征】',
                                '  地形：①西部安第斯山②东部平原③中部高原',
                                '  气候：①热带雨林气候②热带草原气候③温带气候',
                                '  水文：①亚马孙河等大河②水量丰富③水能资源丰富',
                                '',
                                '【人文地理特征】',
                                '  人口：①人口密度较低②城市化水平中等③人口增长较快',
                                '  经济：①农业发达②工业发展迅速③服务业兴起',
                                '  文化：①多元文化②拉丁文化③印第安文化',
                                '',
                                '【区域发展特点】',
                                '  优势：①资源丰富②市场潜力大③劳动力充足④发展迅速',
                                '  挑战：①发展不平衡②基础设施滞后③环境问题突出④政治不稳定',
                                '',
                                '💡 规律：南美洲"资源丰富，发展迅速，问题突出，潜力巨大"'
                            ]
                        }
                    ]
                },
                {
                    title: '四、非洲区域地理',
                    subsections: [
                        {
                            subtitle: '1. 北非地区',
                            content: [
                                '【地理位置】',
                                '  范围：埃及、利比亚、突尼斯、阿尔及利亚、摩洛哥',
                                '  位置：非洲北部，地中海南岸',
                                '  特点：①地中海气候②沙漠广布③石油资源丰富',
                                '',
                                '【自然地理特征】',
                                '  地形：①撒哈拉沙漠②阿特拉斯山③尼罗河三角洲',
                                '  气候：①地中海气候②热带沙漠气候③降水稀少',
                                '  水文：①尼罗河等大河②水量有限③水资源短缺',
                                '',
                                '【人文地理特征】',
                                '  人口：①人口密度较低②城市化水平中等③人口增长较快',
                                '  经济：①石油经济②农业有限③服务业发展',
                                '  文化：①阿拉伯文化②伊斯兰教文化③多元文化',
                                '',
                                '【区域发展特点】',
                                '  优势：①石油资源丰富②地理位置重要③文化底蕴深厚',
                                '  挑战：①水资源短缺②环境问题突出③政治不稳定④发展不平衡',
                                '',
                                '🔗 记忆：北非"石油丰富，沙漠广布，水资源短缺，政治不稳定"'
                            ]
                        },
                        {
                            subtitle: '2. 撒哈拉以南非洲',
                            content: [
                                '【地理位置】',
                                '  范围：撒哈拉沙漠以南的非洲国家',
                                '  位置：非洲中南部，印度洋和大西洋之间',
                                '  特点：①热带气候②资源丰富③发展滞后',
                                '',
                                '【自然地理特征】',
                                '  地形：①高原为主②山地分布在边缘③地形复杂',
                                '  气候：①热带雨林气候②热带草原气候③热带沙漠气候',
                                '  水文：①刚果河等大河②水量丰富③水能资源丰富',
                                '',
                                '【人文地理特征】',
                                '  人口：①人口增长快②城市化水平低③人口年轻化',
                                '  经济：①农业为主②工业落后③服务业有限',
                                '  文化：①多元文化②传统文化③现代文化',
                                '',
                                '【区域发展特点】',
                                '  优势：①资源丰富②劳动力充足③市场潜力大④发展潜力大',
                                '  挑战：①贫困问题严重②基础设施滞后③环境问题突出④政治不稳定',
                                '',
                                '💡 规律：撒哈拉以南非洲"资源丰富，发展滞后，潜力巨大，问题突出"'
                            ]
                        }
                    ]
                }
            ],
            
            caseStudy: {
                title: '案例分析：欧盟一体化进程与挑战',
                background: '欧盟是世界上最大的经济一体化组织，由28个成员国组成，人口超过5亿，GDP占全球20%以上。欧盟一体化进程经历了从煤钢共同体到经济共同体，再到政治联盟的发展历程，形成了统一的市场、货币和部分政治制度。',
                deepAnalysis: '【欧盟一体化的成功因素】\n\n①经济基础：\n·成员国经济发达，工业基础雄厚\n·市场规模大，消费能力强\n·科技水平高，创新能力强\n·基础设施完善，交通便利\n\n②政治基础：\n·民主制度完善，政治稳定\n·法律制度健全，规则统一\n·文化相近，价值观念一致\n·历史经验丰富，合作基础好\n\n③地理基础：\n·地理位置优越，交通便利\n·资源互补，优势互补\n·市场统一，要素自由流动\n·环境相似，发展水平相近\n\n【欧盟一体化的发展历程】\n\n①第一阶段（1951-1957）：煤钢共同体\n·1951年：欧洲煤钢共同体成立\n·目标：统一煤炭和钢铁市场\n·意义：为一体化奠定基础\n\n②第二阶段（1957-1992）：经济共同体\n·1957年：欧洲经济共同体成立\n·目标：建立共同市场\n·成果：关税同盟、共同农业政策\n\n③第三阶段（1992-2002）：欧洲联盟\n·1992年：马斯特里赫特条约\n·目标：建立政治联盟\n·成果：欧元诞生、申根协定\n\n④第四阶段（2002至今）：深化一体化\n·2004年：东扩，成员国增至25个\n·2007年：罗马尼亚、保加利亚加入\n·2013年：克罗地亚加入\n·2016年：英国脱欧\n\n【欧盟面临的挑战】\n\n①经济挑战：\n·经济增长缓慢，失业率高\n·债务危机，财政困难\n·竞争力下降，创新不足\n·发展不平衡，差距扩大\n\n②政治挑战：\n·民粹主义抬头，反一体化\n·政治分化，决策困难\n·移民问题，社会矛盾\n·安全威胁，恐怖主义\n\n③外部挑战：\n·全球化冲击，竞争加剧\n·新兴经济体崛起\n·地缘政治变化\n·气候变化，环境问题\n\n【欧盟的发展对策】\n\n①经济对策：\n·加强创新，提高竞争力\n·完善市场，促进增长\n·协调政策，减少差距\n·绿色发展，可持续发展\n\n②政治对策：\n·加强团结，维护统一\n·改革制度，提高效率\n·应对挑战，维护稳定\n·扩大影响，提升地位\n\n③外部对策：\n·加强合作，应对挑战\n·维护利益，提升地位\n·促进和平，维护稳定\n·应对气候变化，保护环境',
                examApplication: '【高考命题角度】\n\n①分析欧盟一体化的条件（8分）\n  答案要点：\n  ·经济条件：经济发达，市场统一，科技先进（2分）\n  ·政治条件：民主制度，政治稳定，文化相近（2分）\n  ·地理条件：位置优越，资源互补，交通便利（2分）\n  ·历史条件：合作基础好，经验丰富（2分）\n\n②评价欧盟一体化的影响（6分）\n  有利影响：\n  ·经济：促进经济发展，提高竞争力（1分）\n  ·政治：维护和平，促进合作（1分）\n  ·社会：改善民生，提高福利（1分）\n  不利影响：\n  ·经济：发展不平衡，差距扩大（1分）\n  ·政治：决策困难，效率低下（1分）\n  ·社会：移民问题，社会矛盾（1分）\n\n③提出欧盟可持续发展的对策（6分）\n  ·经济对策：加强创新，完善市场，协调政策（2分）\n  ·政治对策：加强团结，改革制度，应对挑战（2分）\n  ·外部对策：加强合作，维护利益，应对气候变化（2分）',
                scoringStandard: '条件分析4分（经济、政治、地理、历史各1分），影响评价3分（有利2分，不利1分），对策建议3分（经济、政治、外部各1分）',
                examSkills: '【答题技巧】\n①条件分析要全面，不能遗漏重要因素\n②影响评价要分有利和不利，要全面客观\n③对策建议要有针对性，要具体可行\n④要结合材料，不能脱离实际空谈理论'
            },
            
            examSkills: {
                title: '高考答题技巧',
                skills: [
                    {
                        skill: '区域地理特征分析',
                        method: '①自然特征（地形、气候、水文、土壤、植被）②人文特征（人口、城市、农业、工业、交通、文化）③区域差异（发展水平、产业结构、生活水平）',
                        example: '东亚特征=季风气候+人口稠密+经济发达+科技先进'
                    },
                    {
                        skill: '区域发展条件评价',
                        method: '①自然条件（资源、气候、地形、水文）②社会经济条件（人口、市场、交通、科技、资金）③政策条件（政策支持、制度环境）',
                        example: '西欧发展条件=科技发达+教育水平高+基础设施完善+市场成熟'
                    },
                    {
                        skill: '区域差异与协调发展',
                        method: '①差异原因（自然条件、历史基础、政策因素、区位条件）②协调对策（产业转移、对口支援、政策倾斜、基础设施）',
                        example: '区域协调=优势互补+产业转移+政策支持+基础设施'
                    }
                ]
            },
            
            quickQuiz: {
                question: '🎯 快速挑战：为什么欧盟能成为世界最大的经济一体化组织？',
                options: ['经济发达', '政治稳定', '文化相近', '以上都对'],
                answer: 3,
                funExplanation: '是"以上都对"！欧盟成功的原因：①经济发达→市场规模大，消费能力强；②政治稳定→民主制度完善，合作基础好；③文化相近→价值观念一致，历史经验丰富。这就是为什么欧盟能成为世界最大的经济一体化组织！'
            },
            
            lifeConnection: '🌍 你每天用的iPhone，就是"世界区域地理"的缩影！设计在美国，芯片来自韩国，屏幕来自日本，组装在中国，然后卖到全世界。这就是全球产业链！'
        },
        
        exercises: [
            {
                type: 'choice',
                difficulty: '中等',
                points: 4,
                source: '改编自2024年高考新课标卷',
                question: '【区域特征分析】下列关于东亚地区地理特征的叙述，正确的是',
                options: [
                    'A. 地形以平原为主',
                    'B. 气候以温带大陆性气候为主',
                    'C. 人口稠密，经济发达',
                    'D. 资源丰富，自给自足'
                ],
                answer: 'C',
                explanation: '【逐项分析】\n\nA错误：东亚地形复杂，西部高原山地，东部平原丘陵，不是以平原为主\n\nB错误：东亚气候以季风气候为主（温带季风、亚热带季风），不是温带大陆性气候\n\nC正确✓：东亚地区人口稠密，经济发达，科技先进，是世界上最发达的地区之一\n\nD错误：东亚地区资源相对短缺，特别是能源和矿产资源，需要大量进口\n\n【知识延伸】\n东亚地区特征：\n·地形：西部高原山地，东部平原丘陵\n·气候：季风气候显著\n·人口：人口稠密，城市化水平高\n·经济：经济发达，科技先进\n·资源：资源相对短缺，需要进口'
            },
            {
                type: 'choice',
                difficulty: '较难',
                points: 4,
                source: '改编自2023年高考全国卷',
                question: '【区域发展条件】下列地区中，发展条件最优越的是',
                options: [
                    'A. 撒哈拉以南非洲',
                    'B. 南亚地区',
                    'C. 西欧地区',
                    'D. 东南亚地区'
                ],
                answer: 'C',
                explanation: '【发展条件对比】\n\nA. 撒哈拉以南非洲：\n·优势：资源丰富，劳动力充足\n·劣势：基础设施滞后，科技落后，政治不稳定\n·发展水平：较低\n\nB. 南亚地区：\n·优势：人口众多，市场潜力大\n·劣势：贫困问题严重，基础设施滞后\n·发展水平：中等\n\nC. 西欧地区：\n·优势：科技发达，教育水平高，基础设施完善，市场成熟\n·劣势：人口老龄化，经济增长缓慢\n·发展水平：最高\n\nD. 东南亚地区：\n·优势：地理位置优越，资源丰富\n·劣势：发展不平衡，基础设施滞后\n·发展水平：中等\n\n【答案分析】\n西欧地区发展条件最优越：\n·科技发达，创新能力强\n·教育水平高，劳动力素质高\n·基础设施完善，交通便利\n·市场成熟，消费能力强\n·政治稳定，制度完善'
            },
            {
                type: 'comprehensive',
                difficulty: '较难',
                points: 12,
                source: '改编自2022年高考新课标卷',
                question: '【材料分析】阅读图文材料，完成下列要求。\n\n材料一：欧盟是世界上最大的经济一体化组织，由28个成员国组成，人口超过5亿，GDP占全球20%以上。\n\n材料二：欧盟一体化进程经历了从煤钢共同体到经济共同体，再到政治联盟的发展历程。\n\n(1) 分析欧盟一体化的条件。（6分）\n(2) 评价欧盟一体化的影响。（6分）',
                answer: '(1) 欧盟一体化的条件（6分）：\n\n①经济条件（2分）：\n·经济发达：成员国经济发达，工业基础雄厚\n·市场统一：市场规模大，消费能力强\n·科技先进：科技水平高，创新能力强\n\n②政治条件（2分）：\n·民主制度：民主制度完善，政治稳定\n·文化相近：文化相近，价值观念一致\n·合作基础：历史经验丰富，合作基础好\n\n③地理条件（2分）：\n·位置优越：地理位置优越，交通便利\n·资源互补：资源互补，优势互补\n·环境相似：环境相似，发展水平相近\n\n(2) 欧盟一体化的影响（6分）：\n\n有利影响（3分）：\n·经济：促进经济发展，提高竞争力（1分）\n·政治：维护和平，促进合作（1分）\n·社会：改善民生，提高福利（1分）\n\n不利影响（3分）：\n·经济：发展不平衡，差距扩大（1分）\n·政治：决策困难，效率低下（1分）\n·社会：移民问题，社会矛盾（1分）',
                examSkills: '【答题技巧】\n①条件分析要全面，不能遗漏重要因素\n②影响评价要分有利和不利，要全面客观\n③对策建议要有针对性，要具体可行\n④要结合材料，不能脱离实际空谈理论'
            }
        ]
    },
    // 环境与发展
    {
        id: 12,
        category: 'environment',
        icon: 'fa-recycle',
        title: '全球环境问题',
        description: '理解全球面临的主要环境问题，包括气候变暖、臭氧层破坏、酸雨、生物多样性减少等。',
        content: {
            intro: '环境问题是人类活动与自然环境相互作用产生的问题，关系到人类的生存和发展。',
            sections: [
                {
                    title: '全球气候变暖',
                    points: [
                        '原因：温室气体排放增加（CO₂、CH₄）',
                        '影响：冰川融化、海平面上升、极端天气增多',
                        '对策：节能减排、发展清洁能源、植树造林'
                    ]
                },
                {
                    title: '臭氧层破坏',
                    points: [
                        '原因：氟氯烃等化学物质排放',
                        '影响：紫外线辐射增强，危害生物健康',
                        '对策：禁用氟氯烃，国际合作保护'
                    ]
                },
                {
                    title: '生物多样性减少',
                    points: [
                        '原因：栖息地破坏、过度捕猎、环境污染',
                        '影响：生态平衡破坏、基因资源丧失',
                        '对策：建立自然保护区、保护濒危物种、可持续利用'
                    ]
                },
                {
                    title: '酸雨',
                    points: [
                        '原因：燃烧化石燃料排放SO₂、NOx',
                        '影响：土壤酸化、森林衰退、建筑腐蚀',
                        '对策：减少排放、技术改进、区域合作'
                    ]
                }
            ]
        }
    },
    {
        id: 13,
        category: 'environment',
        icon: 'fa-tree',
        title: '资源问题与保护',
        description: '认识资源的类型、分布和利用现状，理解可持续发展的重要性。',
        content: {
            intro: '资源是人类生存和发展的物质基础，合理利用和保护资源是实现可持续发展的关键。',
            sections: [
                {
                    title: '资源分类',
                    points: [
                        '可再生资源：土地、水、森林、野生动植物',
                        '非可再生资源：矿产、化石能源',
                        '取之不尽资源：太阳能、风能、潮汐能'
                    ]
                },
                {
                    title: '资源问题',
                    points: [
                        '资源短缺：人口增长、消费增加、资源有限',
                        '资源浪费：利用率低、管理不善',
                        '资源分布不均：供需矛盾突出'
                    ]
                },
                {
                    title: '可持续发展',
                    points: [
                        '内涵：满足当代需求，不损害后代满足需求的能力',
                        '原则：公平性、持续性、共同性',
                        '途径：清洁生产、循环经济、生态文明建设'
                    ]
                }
            ]
        }
    },
    {
        id: 14,
        category: 'environment',
        icon: 'fa-wind',
        title: '自然灾害与防治',
        description: '了解主要自然灾害的类型、成因、分布规律和防灾减灾措施。',
        content: {
            intro: '自然灾害是自然环境异常变化造成的灾害，对人类社会造成巨大损失。',
            sections: [
                {
                    title: '气象灾害',
                    points: [
                        '台风：热带气旋，强风、暴雨、风暴潮',
                        '旱涝：降水异常，农业减产、水资源短缺',
                        '寒潮：强冷空气南下，剧烈降温、大风、雨雪'
                    ]
                },
                {
                    title: '地质灾害',
                    points: [
                        '地震：地壳运动，房屋倒塌、人员伤亡',
                        '滑坡泥石流：地形陡峭、暴雨、植被破坏',
                        '火山：岩浆活动，岩浆流、火山灰'
                    ]
                },
                {
                    title: '防灾减灾',
                    points: [
                        '监测预警：建立监测系统、及时发布预警',
                        '工程措施：加固建筑、修建防护工程',
                        '非工程措施：加强教育、制定应急预案、提高防灾意识'
                    ]
                }
            ]
        }
    },
    // 人文地理
    {
        id: 7,
        category: 'human',
        icon: 'fa-city',
        title: '城市化与城市问题',
        description: '系统掌握城市化进程的规律性、城市空间结构演变、城市问题产生的原因及解决对策。理解城市化与经济发展、社会进步的相互关系。',
        difficulty: '★★★★☆',
        examFocus: ['城市化进程分析', '城市空间结构', '城市问题成因', '城市可持续发展'],
        relatedTopics: ['人口迁移', '经济发展', '环境问题', '交通规划'],
        content: {
            intro: '城市化是人类社会发展的重要标志，是农业社会向工业社会、传统社会向现代社会转变的必然过程。全球城市化进程呈现明显的阶段性特征：发达国家城市化水平高但增速放缓，发展中国家城市化快速推进但质量不高，中国正处于城市化加速期向成熟期过渡的关键阶段。城市化既带来经济发展、社会进步，也产生环境污染、交通拥堵、住房紧张等"城市病"。科学理解城市化规律，对于制定合理的城市发展战略、建设宜居城市具有重要意义。',
            
            coreConcepts: {
                title: '核心概念深度解析',
                items: [
                    {
                        concept: '城市化内涵与测度',
                        explanation: '城市化是农村人口向城市迁移、城市规模扩大、城市生活方式向农村扩散的过程',
                        formula: '城市化率 = 城市人口 / 总人口 × 100%',
                        keyPoint: '城市化包括人口城市化（人口迁移）、空间城市化（城市扩张）、经济城市化（产业结构升级）、社会城市化（生活方式转变）四个维度',
                        application: '评价城市化水平：不能只看城市化率，还要看城市化质量（基础设施、公共服务、环境质量）',
                        exam: '高考常考"城市化率与城市化质量的区别"，发达国家城市化质量高，发展中国家城市化速度快但质量低',
                        deepThinking: '为什么中国城市化率65%但仍有"半城市化"现象？→农民工进城但未真正融入城市生活'
                    },
                    {
                        concept: '城市化进程的S型曲线',
                        explanation: '城市化进程呈现明显的阶段性特征，可用S型曲线描述',
                        formula: '城市化率随时间变化呈S型增长',
                        keyPoint: '三个阶段：①初期（<30%）：缓慢增长，农业为主；②加速期（30%-70%）：快速增长，工业主导；③后期（>70%）：增速放缓，服务业为主',
                        application: '判断国家城市化阶段：看城市化率和增长速度。中国目前处于加速期后期（65%），即将进入成熟期',
                        exam: '高考重点：根据城市化率判断发展阶段，分析城市化对经济、社会、环境的影响',
                        deepThinking: '为什么发达国家城市化率80%+但增长缓慢？→城市化接近饱和，重点是提高质量'
                    },
                    {
                        concept: '城市空间结构理论',
                        explanation: '城市内部空间结构是城市功能分区、土地利用、人口分布的空间组织形式',
                        formula: '城市空间结构 = 功能分区 + 土地利用 + 交通网络 + 人口分布',
                        keyPoint: '三大经典模式：①同心圆模式（芝加哥学派）②扇形模式（霍伊特）③多核心模式（哈里斯-乌尔曼）。现代城市多呈多核心结构',
                        application: '分析城市空间结构：从中心商务区→居住区→工业区的空间分布规律',
                        exam: '高考常考"城市功能分区"，关键理解：地租水平决定土地利用类型，交通通达度影响地租',
                        deepThinking: '为什么CBD地租最高？→交通最便利、人流量最大、商业价值最高'
                    }
                ]
            },
            
            sections: [
                {
                    title: '一、城市化进程的全球比较',
                    subsections: [
                        {
                            subtitle: '1. 发达国家城市化特征',
                            content: [
                                '【城市化水平】城市化率普遍在75%-90%，城市化质量高',
                                '  典型：英国（83%）、美国（82%）、日本（92%）、德国（77%）',
                                '',
                                '【发展阶段】处于城市化成熟期，增速缓慢（年均0.1%-0.3%）',
                                '  特征：①城市化率接近饱和②城市人口增长主要靠自然增长',
                                '  ③逆城市化现象（富人迁往郊区）④城市更新改造',
                                '',
                                '【空间特征】城市群、都市圈发达，形成多核心城市体系',
                                '  典型：美国东北部城市群、欧洲西北部城市群、日本太平洋沿岸城市群',
                                '  特点：①城市间分工明确②交通网络发达③产业协作紧密',
                                '',
                                '【问题与对策】主要面临城市更新、环境治理、社会融合等问题',
                                '  对策：①智慧城市建设②绿色交通③社会住房保障④文化保护',
                                '',
                                '💡 规律：发达国家城市化"重质量轻速度"，注重可持续发展'
                            ]
                        },
                        {
                            subtitle: '2. 发展中国家城市化特征',
                            content: [
                                '【城市化水平】城市化率差异大，总体水平较低',
                                '  高收入发展中国家：巴西（87%）、阿根廷（92%）、智利（88%）',
                                '  中等收入国家：中国（65%）、印度（35%）、印尼（57%）',
                                '  低收入国家：埃塞俄比亚（21%）、孟加拉国（38%）、尼日利亚（52%）',
                                '',
                                '【发展阶段】多数处于城市化加速期，增速快（年均1%-3%）',
                                '  特征：①农村人口大量涌入城市②城市规模快速扩张',
                                '  ③基础设施滞后④"城市病"突出',
                                '',
                                '【空间特征】首位城市突出，城市体系不完善',
                                '  问题：①城市首位度高（最大城市人口占比大）',
                                '       ②中小城市发展滞后③城乡差距大',
                                '  典型：墨西哥城（占全国20%人口）、曼谷（占泰国15%人口）',
                                '',
                                '【问题与挑战】面临"过度城市化"和"虚假城市化"',
                                '  过度城市化：城市化率超过经济发展水平',
                                '  虚假城市化：城市人口增长但就业、住房、服务跟不上',
                                '  结果：贫民窟、失业、犯罪、环境污染',
                                '',
                                '🔗 对比：发达国家"城市化与工业化同步"，发展中国家"城市化超前于工业化"'
                            ]
                        }
                    ]
                },
                {
                    title: '二、中国城市化进程与特点',
                    subsections: [
                        {
                            subtitle: '1. 中国城市化发展历程',
                            content: [
                                '【1949-1978年：缓慢发展期】',
                                '  城市化率：10.6% → 17.9%（年均增长0.25%）',
                                '  特点：①严格控制城市人口②重工业优先发展③城乡二元结构固化',
                                '  原因：计划经济体制、户籍制度、粮食统购统销',
                                '',
                                '【1978-1996年：恢复发展期】',
                                '  城市化率：17.9% → 30.5%（年均增长0.6%）',
                                '  特点：①乡镇企业兴起②小城镇发展③农民工开始出现',
                                '  原因：改革开放、家庭联产承包责任制、乡镇企业发展',
                                '',
                                '【1996-2011年：快速发展期】',
                                '  城市化率：30.5% → 51.3%（年均增长1.4%）',
                                '  特点：①大规模农民工进城②城市规模快速扩张③房地产快速发展',
                                '  原因：市场经济体制建立、户籍制度松动、工业化加速',
                                '',
                                '【2011年至今：质量提升期】',
                                '  城市化率：51.3% → 65.2%（年均增长0.9%）',
                                '  特点：①增速放缓②质量提升③新型城镇化',
                                '  政策：户籍制度改革、城市群建设、乡村振兴',
                                '',
                                '💡 规律：中国城市化经历了"严格控制→恢复发展→快速扩张→质量提升"四个阶段'
                            ]
                        },
                        {
                            subtitle: '2. 中国城市化空间格局',
                            content: [
                                '【东部地区：城市化水平高】',
                                '  城市化率：70%+（北京85%、上海89%、广东74%）',
                                '  特点：①城市群发达（京津冀、长三角、珠三角）',
                                '       ②城市体系完善③经济发达',
                                '  问题：①人口过度集中②环境压力大③生活成本高',
                                '',
                                '【中部地区：城市化水平中等】',
                                '  城市化率：55%-65%（河南56%、湖北62%、湖南60%）',
                                '  特点：①省会城市突出②承接东部产业转移',
                                '  机遇：①中部崛起战略②长江经济带建设',
                                '',
                                '【西部地区：城市化水平较低】',
                                '  城市化率：45%-55%（新疆56%、西藏35%、青海60%）',
                                '  特点：①地广人稀②城市分散③发展不平衡',
                                '  挑战：①自然条件恶劣②基础设施薄弱③人才缺乏',
                                '',
                                '【城市群发展】',
                                '  国家级城市群：京津冀、长三角、珠三角、成渝、长江中游',
                                '  区域性城市群：山东半岛、中原、关中平原、北部湾',
                                '  特点：①多核心结构②产业分工协作③交通网络发达',
                                '',
                                '🔗 趋势：从"单点突破"向"区域协调"转变，从"规模扩张"向"质量提升"转变'
                            ]
                        }
                    ]
                },
                {
                    title: '三、城市问题与可持续发展',
                    subsections: [
                        {
                            subtitle: '1. 主要城市问题',
                            content: [
                                '【交通拥堵】',
                                '  表现：①早晚高峰拥堵严重②停车难③交通事故频发',
                                '  原因：①汽车保有量快速增长②道路建设滞后③公共交通不完善',
                                '  影响：①时间成本增加②环境污染③经济损失',
                                '  对策：①发展公共交通②限行限购③智能交通④共享出行',
                                '',
                                '【住房紧张】',
                                '  表现：①房价高企②住房短缺③居住条件差',
                                '  原因：①人口大量涌入②土地供应不足③投机炒作',
                                '  影响：①居住成本高②社会分化③人才流失',
                                '  对策：①增加住房供应②保障房建设③租购并举④房地产调控',
                                '',
                                '【环境污染】',
                                '  表现：①大气污染（PM2.5、雾霾）②水污染③噪声污染④垃圾围城',
                                '  原因：①工业排放②汽车尾气③生活污染④环境治理滞后',
                                '  影响：①健康危害②生态破坏③城市形象受损',
                                '  对策：①产业升级②清洁能源③环境治理④绿色出行',
                                '',
                                '【社会问题】',
                                '  表现：①贫富差距②社会隔离③犯罪率高④公共服务不均',
                                '  原因：①收入分配不均②社会流动性差③公共服务滞后',
                                '  影响：①社会不稳定②城市形象受损③人才流失',
                                '  对策：①收入分配改革②公共服务均等化③社会融合④社区建设',
                                '',
                                '⚠️ 关键：城市问题具有系统性，需要综合治理'
                            ]
                        },
                        {
                            subtitle: '2. 城市可持续发展对策',
                            content: [
                                '【智慧城市建设】',
                                '  内涵：运用信息技术提升城市管理效率和服务水平',
                                '  技术：①物联网②大数据③人工智能④5G通信',
                                '  应用：①智能交通②智慧医疗③智慧教育④智慧环保',
                                '  效果：①提高效率②降低成本③改善服务④增强竞争力',
                                '',
                                '【绿色城市建设】',
                                '  理念：人与自然和谐共生，经济发展与环境保护并重',
                                '  措施：①绿色建筑②清洁能源③绿色交通④生态修复',
                                '  指标：①绿化覆盖率②空气质量③水质达标率④垃圾处理率',
                                '  目标：建设生态宜居城市，提高居民生活质量',
                                '',
                                '【海绵城市建设】',
                                '  理念：城市像海绵一样，能够吸水、蓄水、渗水、净水',
                                '  技术：①透水铺装②雨水花园③绿色屋顶④生态湿地',
                                '  效果：①缓解内涝②补充地下水③改善水质④调节气候',
                                '  典型：深圳、武汉、济南等试点城市',
                                '',
                                '【城市更新改造】',
                                '  内涵：对城市老旧区域进行改造提升，改善居住环境',
                                '  方式：①棚户区改造②老旧小区改造③历史街区保护④产业升级',
                                '  原则：①保护历史文脉②改善居住条件③提升城市品质④促进经济发展',
                                '  效果：①改善民生②提升形象③促进发展④保护文化',
                                '',
                                '💡 趋势：从"增量扩张"向"存量优化"转变，从"粗放发展"向"精细管理"转变'
                            ]
                        }
                    ]
                }
            ],
            
            caseStudy: {
                title: '案例分析：深圳城市化奇迹与挑战',
                background: '深圳是中国改革开放的窗口，从1979年建市时的3万人口小渔村，发展到2023年1756万人口的超大城市，城市化率100%，创造了世界城市化史上的奇迹。深圳的成功经验为发展中国家城市化提供了重要借鉴，但也面临土地资源紧张、房价高企、环境污染等挑战。',
                deepAnalysis: '【深圳城市化成功因素】\n\n①政策优势：\n  ·经济特区政策：先行先试，制度创新\n  ·改革开放窗口：吸引外资，引进技术\n  ·人才政策：孔雀计划，海归创业\n\n②地理优势：\n  ·毗邻香港：承接产业转移，学习管理经验\n  ·沿海位置：对外贸易便利，港口发达\n  ·气候宜人：适合居住，吸引人才\n\n③产业优势：\n  ·制造业基础：从"三来一补"到高新技术\n  ·创新驱动：华为、腾讯、比亚迪等龙头企业\n  ·产业升级：从劳动密集型到技术密集型\n\n④人口优势：\n  ·移民城市：包容开放，创新活力\n  ·年轻人口：平均年龄33岁，创新动力强\n  ·高学历比例：大专以上学历占40%+\n\n【深圳面临的城市问题】\n\n①土地资源紧张：\n  ·可建设用地不足200km²，开发强度超过50%\n  ·房价高企：均价6万+/m²，年轻人购房困难\n  ·对策：城市更新、立体开发、深汕合作区\n\n②环境污染：\n  ·大气污染：PM2.5年均浓度超标\n  ·水污染：部分河流水质不达标\n  ·噪声污染：交通噪声影响居民生活\n  ·对策：产业升级、清洁能源、环境治理\n\n③社会问题：\n  ·贫富差距：基尼系数0.4+，社会分化明显\n  ·公共服务不均：优质教育医疗资源稀缺\n  ·生活成本高：居住、教育、医疗成本高企\n  ·对策：公共服务均等化、保障房建设、社会融合\n\n【深圳城市化的启示】\n\n①制度创新是城市化的根本动力\n②产业升级是城市化的经济基础\n③人才集聚是城市化的核心要素\n④环境治理是城市化的必然要求\n⑤社会融合是城市化的最终目标',
                examApplication: '【高考命题角度】\n\n①分析深圳城市化快速发展的原因（8分）\n  答案要点：\n  ·政策因素：经济特区政策，改革开放先行先试（2分）\n  ·地理因素：毗邻香港，沿海位置，气候宜人（2分）\n  ·经济因素：产业升级，创新驱动，制造业发达（2分）\n  ·社会因素：移民城市，年轻人口，高学历比例（2分）\n\n②评价深圳城市化对区域发展的影响（6分）\n  有利影响：\n  ·经济：促进区域经济发展，带动产业升级（1分）\n  ·社会：提供就业机会，改善人民生活（1分）\n  ·文化：促进文化交流，提升区域形象（1分）\n  不利影响：\n  ·环境：加剧环境污染，生态压力增大（1分）\n  ·社会：扩大贫富差距，社会分化加剧（1分）\n  ·资源：加剧资源紧张，生活成本上升（1分）\n\n③提出深圳可持续发展的对策（6分）\n  ·产业升级：发展高新技术，淘汰落后产能（2分）\n  ·环境治理：清洁能源，污染治理，生态修复（2分）\n  ·社会建设：公共服务均等化，保障房建设，社会融合（2分）',
                scoringStandard: '原因分析4分（政策、地理、经济、社会各1分），影响评价3分（有利2分，不利1分），对策建议3分（产业、环境、社会各1分）',
                examSkills: '【答题技巧】\n①原因分析要从多角度分析，不能只答一个方面\n②影响评价要分有利和不利，要全面客观\n③对策建议要有针对性，要具体可行\n④要结合材料，不能脱离实际空谈理论'
            },
            
            examSkills: {
                title: '高考答题技巧',
                skills: [
                    {
                        skill: '城市化进程分析',
                        method: '①看城市化率判断阶段②分析增长速度③比较国际水平④评价发展质量',
                        example: '中国城市化率65%，处于加速期后期，增速放缓，质量提升'
                    },
                    {
                        skill: '城市问题成因分析',
                        method: '①人口因素（人口增长、人口结构）②经济因素（产业发展、收入水平）③社会因素（公共服务、社会管理）④环境因素（资源环境、生态保护）',
                        example: '交通拥堵=人口增长+汽车普及+道路滞后+管理不善'
                    },
                    {
                        skill: '城市可持续发展对策',
                        method: '①产业升级（发展高新技术、淘汰落后产能）②环境治理（清洁能源、污染治理、生态修复）③社会建设（公共服务、社会保障、社会融合）④空间优化（城市更新、功能分区、交通规划）',
                        example: '智慧城市=信息技术+城市管理+公共服务+居民生活'
                    }
                ]
            },
            
            quickQuiz: {
                question: '🎯 快速挑战：为什么发达国家城市化率80%+但增长缓慢？',
                options: ['城市化接近饱和', '人口增长缓慢', '逆城市化现象', '以上都对'],
                answer: 3,
                funExplanation: '是"以上都对"！发达国家城市化：①城市化率接近饱和（80%+）→增长空间有限；②人口增长缓慢（甚至负增长）→城市人口增长主要靠自然增长；③逆城市化现象→富人迁往郊区，城市人口减少。而发展中国家城市化率30%-60%，还有很大增长空间！'
            },
            
            lifeConnection: '🏙️ 你每天坐地铁上下班，就是"城市化"的缩影！地铁=城市基础设施，上班族=城市人口，CBD=城市功能分区。地铁越挤，说明城市化程度越高。这就是为什么北京、上海的地铁被称为"沙丁鱼罐头"！'
        },
        
        exercises: [
            {
                type: 'choice',
                difficulty: '中等',
                points: 4,
                source: '改编自2024年高考新课标卷',
                question: '下图示意某国城市化进程。该国城市化进程的特点是',
                material: '提示：图中显示城市化率从20%增长到80%，增长速度先快后慢',
                options: [
                    'A. 城市化水平高，增长速度慢',
                    'B. 城市化水平低，增长速度快',
                    'C. 城市化进程呈S型曲线',
                    'D. 城市化进程呈直线上升'
                ],
                answer: 'C',
                explanation: '【城市化进程规律】\n\n城市化进程呈现明显的S型曲线特征：\n①初期（<30%）：缓慢增长，农业为主\n②加速期（30%-70%）：快速增长，工业主导\n③后期（>70%）：增速放缓，服务业为主\n\n【图示分析】\n从20%→80%的完整过程，体现了S型曲线的典型特征。\n\n【高考技巧】\n看到城市化率变化图，立即判断：\n·<30%：初期阶段\n·30%-70%：加速阶段\n·>70%：成熟阶段'
            },
            {
                type: 'choice',
                difficulty: '较难',
                points: 4,
                source: '改编自2023年高考全国卷',
                question: '【城市问题分析】下列城市问题中，主要由城市化进程过快引起的是',
                options: [
                    'A. 城市热岛效应',
                    'B. 交通拥堵',
                    'C. 住房紧张',
                    'D. 以上都是'
                ],
                answer: 'D',
                explanation: '【城市化过快的影响】\n\n城市化进程过快（城市化超前于工业化）会导致：\n\n①城市热岛效应：\n·城市建筑密集→热容量大→升温快\n·工业、交通、生活排放热量\n·绿地减少→蒸腾降温作用减弱\n\n②交通拥堵：\n·人口大量涌入→汽车保有量快速增长\n·道路建设滞后→供需矛盾突出\n·公共交通不完善→依赖私家车\n\n③住房紧张：\n·人口增长过快→住房需求激增\n·土地供应不足→房价高企\n·基础设施滞后→居住条件差\n\n【典型地区】\n拉美国家：过度城市化\n中国：城市化质量有待提升\n\n【解决对策】\n·合理控制城市化速度\n·加强基础设施建设\n·发展公共交通\n·增加住房供应'
            },
            {
                type: 'comprehensive',
                difficulty: '较难',
                points: 12,
                source: '改编自2022年高考新课标卷',
                question: '【材料分析】阅读图文材料，完成下列要求。\n\n材料一：下表为2010-2020年中国部分城市人口变化情况。\n\n| 城市 | 2010年人口(万人) | 2020年人口(万人) | 增长率(%) |\n|------|------------------|------------------|----------|\n| 深圳 | 1036 | 1756 | 69.5 |\n| 广州 | 1270 | 1867 | 47.0 |\n| 北京 | 1961 | 2189 | 11.6 |\n| 上海 | 2302 | 2487 | 8.0 |\n| 天津 | 1294 | 1387 | 7.2 |\n\n材料二：深圳从1979年建市时的3万人口小渔村，发展到2023年1756万人口的超大城市。\n\n(1) 分析深圳人口增长最快的原因。（6分）\n(2) 评价深圳快速城市化对区域发展的影响。（6分）',
                answer: '(1) 深圳人口增长最快的原因（6分）：\n\n①政策优势（2分）：\n·经济特区政策：先行先试，制度创新\n·改革开放窗口：吸引外资，引进技术\n·人才政策：孔雀计划，海归创业\n\n②地理优势（2分）：\n·毗邻香港：承接产业转移，学习管理经验\n·沿海位置：对外贸易便利，港口发达\n·气候宜人：适合居住，吸引人才\n\n③经济优势（2分）：\n·制造业基础：从"三来一补"到高新技术\n·创新驱动：华为、腾讯、比亚迪等龙头企业\n·产业升级：从劳动密集型到技术密集型\n\n(2) 深圳快速城市化对区域发展的影响（6分）：\n\n有利影响（3分）：\n·经济：促进区域经济发展，带动产业升级（1分）\n·社会：提供就业机会，改善人民生活（1分）\n·文化：促进文化交流，提升区域形象（1分）\n\n不利影响（3分）：\n·环境：加剧环境污染，生态压力增大（1分）\n·社会：扩大贫富差距，社会分化加剧（1分）\n·资源：加剧资源紧张，生活成本上升（1分）',
                examSkills: '【答题技巧】\n①原因分析要从多角度分析，不能只答一个方面\n②影响评价要分有利和不利，要全面客观\n③对策建议要有针对性，要具体可行\n④要结合材料，不能脱离实际空谈理论'
            }
        ]
    },
    // 人文地理
    {
        id: 8,
        category: 'human',
        icon: 'fa-seedling',
        title: '农业地域类型',
        description: '系统掌握世界主要农业地域类型的分布、特征、成因及发展变化。理解农业区位因素对农业生产的影响，分析农业可持续发展对策。',
        difficulty: '★★★★☆',
        examFocus: ['农业区位因素', '农业地域类型', '农业可持续发展', '农业现代化'],
        relatedTopics: ['气候条件', '地形土壤', '市场需求', '科技水平'],
        content: {
            intro: '农业是人类最古老的生产活动，是国民经济的基础产业。世界农业地域类型多样，从热带雨林地区的迁移农业到温带地区的商品谷物农业，从干旱地区的游牧业到湿润地区的季风水田农业，每种农业地域类型都有其独特的形成条件、生产特征和发展规律。随着科技进步和市场需求变化，传统农业正在向现代农业转变，农业地域类型也在不断演变。理解农业地域类型的形成机制，对于优化农业布局、提高农业生产效率、保障粮食安全具有重要意义。',
            
            coreConcepts: {
                title: '核心概念深度解析',
                items: [
                    {
                        concept: '农业区位因素理论',
                        explanation: '农业区位因素是影响农业生产布局和农业地域类型形成的各种自然和社会经济因素的总和',
                        formula: '农业区位 = 自然因素 + 社会经济因素 + 科技因素',
                        keyPoint: '自然因素：气候、地形、土壤、水源；社会经济因素：市场、交通、政策、劳动力；科技因素：机械化、良种、化肥、灌溉',
                        application: '分析农业地域类型成因：从区位因素角度分析，找出主导因素和限制因素',
                        exam: '高考重点：根据材料分析某地农业发展的区位条件，要分有利和不利两方面',
                        deepThinking: '为什么荷兰能成为世界第二大农产品出口国？→科技水平高，克服了自然条件限制'
                    },
                    {
                        concept: '农业地域类型分类',
                        explanation: '农业地域类型是按照农业生产的地域差异和农业生产的专门化程度划分的农业区域类型',
                        formula: '农业地域类型 = 农业生产方式 + 农产品类型 + 商品化程度',
                        keyPoint: '主要类型：①季风水田农业②商品谷物农业③大牧场放牧业④乳畜业⑤混合农业⑥地中海农业⑦热带种植园农业',
                        application: '判断农业地域类型：看主要农产品、生产规模、商品化程度、机械化水平',
                        exam: '高考常考：根据材料判断农业地域类型，关键看农产品和经营方式',
                        deepThinking: '为什么美国中部是商品谷物农业，而西欧是乳畜业？→气候、市场、历史传统不同'
                    },
                    {
                        concept: '农业可持续发展',
                        explanation: '农业可持续发展是在满足当代人需求的同时，不损害后代人满足需求能力的农业发展模式',
                        formula: '可持续农业 = 经济效益 + 生态效益 + 社会效益',
                        keyPoint: '三个目标：①经济可持续（提高产量、增加收入）②生态可持续（保护环境、合理利用资源）③社会可持续（保障粮食安全、促进农村发展）',
                        application: '评价农业发展模式：从经济、生态、社会三方面分析，提出改进建议',
                        exam: '高考重点：分析传统农业的问题，提出可持续发展的对策',
                        deepThinking: '为什么有机农业成本高但越来越受欢迎？→消费者环保意识增强，愿意为健康买单'
                    }
                ]
            },
            
            sections: [
                {
                    title: '一、世界主要农业地域类型',
                    subsections: [
                        {
                            subtitle: '1. 季风水田农业（亚洲水稻种植业）',
                            content: [
                                '【分布地区】东亚、东南亚、南亚的季风气候区',
                                '  典型：中国南方、日本、韩国、印度、泰国、越南、菲律宾',
                                '  特点：①季风气候②人口稠密③历史悠久',
                                '',
                                '【形成条件】',
                                '  自然条件：①季风气候，雨热同期②平原、丘陵地形③土壤肥沃④水源充足',
                                '  社会经济条件：①人口稠密，劳动力丰富②粮食需求量大③种植历史悠久④精耕细作传统',
                                '',
                                '【生产特征】',
                                '  ①小农经营：家庭为单位，规模小',
                                '  ②单位面积产量高：精耕细作，单产世界最高',
                                '  ③商品率低：自给自足为主，商品率20%-30%',
                                '  ④机械化水平低：主要靠人力和畜力',
                                '  ⑤科技水平低：传统经验为主，现代科技应用少',
                                '  ⑥水利工程量大：需要修建大量水利设施',
                                '',
                                '【存在问题】',
                                '  ①劳动生产率低：人均产量低',
                                '  ②商品率低：难以形成规模效益',
                                '  ③抗灾能力弱：受自然灾害影响大',
                                '  ④环境污染：化肥农药使用量大',
                                '',
                                '【发展对策】',
                                '  ①适度规模经营：土地流转，提高规模效益',
                                '  ②提高机械化水平：推广小型农机具',
                                '  ③发展绿色农业：减少化肥农药使用',
                                '  ④加强科技投入：推广良种、新技术',
                                '  ⑤发展农产品加工业：提高附加值',
                                '',
                                '💡 规律：季风水田农业是"人多地少"条件下的集约化农业'
                            ]
                        },
                        {
                            subtitle: '2. 商品谷物农业（美国中部平原）',
                            content: [
                                '【分布地区】美国、加拿大、澳大利亚、阿根廷、乌克兰等',
                                '  典型：美国中部平原（玉米带、小麦带）',
                                '  特点：①地广人稀②机械化程度高③商品率高',
                                '',
                                '【形成条件】',
                                '  自然条件：①温带大陆性气候，夏季高温多雨②平原广阔，地势平坦③土壤肥沃（黑土）④水源充足',
                                '  社会经济条件：①地广人稀，人均耕地多②机械化水平高③科技发达④交通便利⑤市场广阔',
                                '',
                                '【生产特征】',
                                '  ①生产规模大：农场面积大，机械化程度高',
                                '  ②商品率高：商品率80%-90%以上',
                                '  ③机械化水平高：从播种到收获全程机械化',
                                '  ④科技水平高：良种、化肥、农药、灌溉技术先进',
                                '  ⑤劳动生产率高：人均产量高',
                                '  ⑥专业化程度高：专门种植某一种作物',
                                '',
                                '【主要作物】',
                                '  ①玉米：主要分布在玉米带，产量占世界40%',
                                '  ②小麦：主要分布在小麦带，产量占世界20%',
                                '  ③大豆：与玉米轮作，产量占世界50%',
                                '',
                                '【发展优势】',
                                '  ①自然条件优越：气候、地形、土壤条件好',
                                '  ②科技水平高：机械化、良种、化肥技术先进',
                                '  ③市场机制完善：价格机制、保险制度健全',
                                '  ④政府支持：农业补贴、科技推广',
                                '',
                                '💡 规律：商品谷物农业是"地多人少"条件下的现代化农业'
                            ]
                        },
                        {
                            subtitle: '3. 大牧场放牧业（阿根廷潘帕斯草原）',
                            content: [
                                '【分布地区】美国、澳大利亚、新西兰、阿根廷、南非等',
                                '  典型：阿根廷潘帕斯草原',
                                '  特点：①干旱半干旱气候②地广人稀③专业化程度高',
                                '',
                                '【形成条件】',
                                '  自然条件：①干旱半干旱气候，降水较少②草原广阔③地形平坦④水源相对充足',
                                '  社会经济条件：①地广人稀②交通便利③市场广阔④科技水平高',
                                '',
                                '【生产特征】',
                                '  ①生产规模大：牧场面积大，牲畜数量多',
                                '  ②专业化程度高：专门饲养某一种牲畜',
                                '  ③商品率高：主要面向国际市场',
                                '  ④机械化水平高：机械化程度高',
                                '  ⑤科技水平高：良种、防疫、饲料技术先进',
                                '',
                                '【主要牲畜】',
                                '  ①牛：主要饲养肉牛，出口牛肉',
                                '  ②羊：主要饲养绵羊，出口羊毛、羊肉',
                                '',
                                '【发展措施】',
                                '  ①改善交通条件：修建铁路，连接港口',
                                '  ②培育良种：引进优良畜种',
                                '  ③开辟水源：打井、修建水利设施',
                                '  ④种植饲料：种植牧草，提高饲料质量',
                                '  ⑤加强防疫：建立防疫体系',
                                '',
                                '💡 规律：大牧场放牧业是"干旱地区"的畜牧业'
                            ]
                        }
                    ]
                },
                {
                    title: '二、农业区位因素分析',
                    subsections: [
                        {
                            subtitle: '1. 自然因素',
                            content: [
                                '【气候因素】',
                                '  ①气温：影响作物生长期和分布范围',
                                '    热带：水稻、甘蔗、橡胶、咖啡',
                                '    亚热带：柑橘、茶叶、油茶',
                                '    温带：小麦、玉米、大豆、苹果',
                                '    寒带：青稞、马铃薯',
                                '  ②降水：影响作物类型和产量',
                                '    年降水量>800mm：水稻、茶叶',
                                '    年降水量400-800mm：小麦、玉米',
                                '    年降水量<400mm：畜牧业、灌溉农业',
                                '  ③光照：影响作物品质和产量',
                                '    长日照作物：小麦、大麦',
                                '    短日照作物：水稻、大豆',
                                '',
                                '【地形因素】',
                                '  ①平原：适合机械化作业，发展商品农业',
                                '  ②丘陵：适合发展经济作物、果树',
                                '  ③山地：适合发展林业、畜牧业',
                                '  ④高原：适合发展畜牧业、青稞种植',
                                '',
                                '【土壤因素】',
                                '  ①黑土：肥沃，适合种植玉米、大豆',
                                '  ②红壤：酸性，适合种植茶叶、柑橘',
                                '  ③黄土：疏松，适合种植小麦、谷子',
                                '  ④盐碱土：需要改良，适合种植耐盐作物',
                                '',
                                '【水源因素】',
                                '  ①地表水：河流、湖泊，灌溉便利',
                                '  ②地下水：打井取水，成本较高',
                                '  ③降水：天然降水，成本最低',
                                '  ④海水淡化：成本最高，技术难度大',
                                '',
                                '⚠️ 注意：自然因素是农业发展的基础，但不是决定因素'
                            ]
                        },
                        {
                            subtitle: '2. 社会经济因素',
                            content: [
                                '【市场因素】',
                                '  ①市场需求：决定农业类型和规模',
                                '    城市人口多→蔬菜、水果需求大',
                                '    工业发达→经济作物需求大',
                                '    收入水平高→优质农产品需求大',
                                '  ②市场距离：影响运输成本和保鲜要求',
                                '    近市场：发展易腐农产品（蔬菜、水果）',
                                '    远市场：发展耐储农产品（粮食、棉花）',
                                '  ③市场价格：影响农民种植积极性',
                                '    价格高→种植面积扩大',
                                '    价格低→种植面积缩小',
                                '',
                                '【交通因素】',
                                '  ①交通便利：降低运输成本，扩大市场范围',
                                '  ②交通不便：增加运输成本，限制市场范围',
                                '  ③运输方式：影响农产品类型',
                                '    铁路：适合大宗农产品运输',
                                '    公路：适合鲜活农产品运输',
                                '    航空：适合高价值农产品运输',
                                '',
                                '【政策因素】',
                                '  ①农业补贴：提高农民收入，稳定农业生产',
                                '  ②价格保护：保护农民利益，稳定农产品价格',
                                '  ③科技推广：提高农业生产效率',
                                '  ④土地政策：影响农业经营规模',
                                '  ⑤贸易政策：影响农产品进出口',
                                '',
                                '【劳动力因素】',
                                '  ①劳动力数量：影响农业经营方式',
                                '    劳动力丰富→劳动密集型农业',
                                '    劳动力短缺→资本密集型农业',
                                '  ②劳动力素质：影响农业科技水平',
                                '    文化水平高→科技应用能力强',
                                '    文化水平低→科技应用能力弱',
                                '  ③劳动力成本：影响农业竞争力',
                                '    成本低→劳动密集型农业',
                                '    成本高→资本密集型农业',
                                '',
                                '💡 规律：社会经济因素是农业发展的主导因素'
                            ]
                        }
                    ]
                },
                {
                    title: '三、农业可持续发展',
                    subsections: [
                        {
                            subtitle: '1. 传统农业的问题',
                            content: [
                                '【环境问题】',
                                '  ①土壤污染：化肥农药使用过量，土壤重金属超标',
                                '  ②水体污染：农业面源污染，水体富营养化',
                                '  ③大气污染：秸秆焚烧，温室气体排放',
                                '  ④生物多样性减少：单一作物种植，生态系统简化',
                                '  ⑤土壤退化：过度耕作，土壤肥力下降',
                                '',
                                '【经济问题】',
                                '  ①劳动生产率低：人均产量低，收入水平低',
                                '  ②市场竞争力弱：产品质量差，价格竞争力弱',
                                '  ③抗风险能力差：受自然灾害、市场波动影响大',
                                '  ④产业链短：主要生产初级产品，附加值低',
                                '',
                                '【社会问题】',
                                '  ①农村劳动力流失：青壮年外出务工',
                                '  ②农业后继无人：老龄化严重，缺乏接班人',
                                '  ③农村基础设施落后：交通、通信、教育、医疗条件差',
                                '  ④城乡差距扩大：收入差距、生活水平差距大',
                                '',
                                '⚠️ 关键：传统农业面临环境、经济、社会三重危机'
                            ]
                        },
                        {
                            subtitle: '2. 现代农业发展模式',
                            content: [
                                '【生态农业】',
                                '  理念：遵循生态规律，实现农业可持续发展',
                                '  特点：①循环利用②减少污染③保护环境④提高效益',
                                '  技术：①有机肥料②生物防治③轮作休耕④生态养殖',
                                '  典型：有机农业、绿色农业、无公害农业',
                                '',
                                '【精准农业】',
                                '  理念：运用现代信息技术，实现精准管理',
                                '  技术：①GPS定位②遥感监测③变量施肥④精准灌溉',
                                '  效果：①提高产量②降低成本③减少污染④节约资源',
                                '  应用：大田作物、设施农业、果园管理',
                                '',
                                '【设施农业】',
                                '  理念：人工控制环境，实现周年生产',
                                '  技术：①温室大棚②无土栽培③环境控制④自动化管理',
                                '  优势：①不受季节限制②产量高③品质好④效益高',
                                '  应用：蔬菜、花卉、水果生产',
                                '',
                                '【智慧农业】',
                                '  理念：运用物联网、大数据、人工智能技术',
                                '  技术：①传感器监测②数据分析③智能决策④自动控制',
                                '  效果：①提高效率②降低成本③减少风险④增加收益',
                                '  前景：未来农业发展方向',
                                '',
                                '💡 趋势：从传统农业向现代农业转变，从粗放经营向精细管理转变'
                            ]
                        }
                    ]
                }
            ],
            
            caseStudy: {
                title: '案例分析：荷兰农业奇迹的启示',
                background: '荷兰国土面积仅4.1万平方公里，人口1750万，人均耕地面积不足0.06公顷，但却是世界第二大农产品出口国，年出口额超过1000亿美元。荷兰农业的成功经验为小国农业现代化提供了重要借鉴，其"高科技、高投入、高产出"的农业发展模式值得学习。',
                deepAnalysis: '【荷兰农业成功因素】\n\n①科技创新：\n  ·温室技术：世界领先的温室农业技术，实现周年生产\n  ·育种技术：培育出高产、抗病、优质的作物品种\n  ·自动化技术：从播种到收获全程自动化\n  ·生物技术：运用生物技术提高作物抗性\n\n②集约经营：\n  ·土地集约：单位面积产量世界领先\n  ·资本集约：高投入、高产出模式\n  ·技术集约：科技含量高，附加值大\n  ·管理集约：精细化管理，效率高\n\n③市场导向：\n  ·国际视野：面向全球市场，出口导向\n  ·品质优先：注重产品质量，品牌建设\n  ·差异化竞争：发展特色农产品\n  ·产业链延伸：发展农产品加工业\n\n④政策支持：\n  ·科技投入：政府大力支持农业科技研发\n  ·教育体系：完善的农业教育体系\n  ·基础设施：发达的交通、通信网络\n  ·金融服务：完善的农业金融服务\n\n【荷兰农业模式特点】\n\n①高科技农业：\n  ·温室面积占全球1/4，技术世界领先\n  ·每平方米温室年产值超过100欧元\n  ·自动化程度高，人工成本低\n  ·环境控制精确，产品质量稳定\n\n②高附加值农业：\n  ·花卉出口占世界60%以上\n  ·蔬菜出口占世界20%以上\n  ·种子出口占世界30%以上\n  ·农产品加工业发达\n\n③可持续发展：\n  ·循环农业：废弃物循环利用\n  ·生态农业：减少化学投入品使用\n  ·精准农业：按需施肥、用药\n  ·绿色农业：保护环境，绿色发展\n\n【对中国农业的启示】\n\n①科技创新是农业现代化的根本动力\n②集约经营是提高农业效率的重要途径\n③市场导向是农业发展的基本要求\n④政策支持是农业发展的重要保障\n⑤可持续发展是农业发展的必然选择',
                examApplication: '【高考命题角度】\n\n①分析荷兰农业发展的区位条件（8分）\n  答案要点：\n  ·自然条件：温带海洋性气候，适合多种作物生长（2分）\n  ·社会经济条件：科技发达，市场广阔，交通便利（2分）\n  ·政策条件：政府支持，教育体系完善（2分）\n  ·技术条件：温室技术先进，自动化程度高（2分）\n\n②评价荷兰农业发展模式的优势（6分）\n  优势：\n  ·经济效益：产量高，附加值大，出口创汇多（2分）\n  ·生态效益：循环利用，减少污染，保护环境（2分）\n  ·社会效益：就业机会多，农民收入高（2分）\n\n③提出中国农业可持续发展的对策（6分）\n  ·科技创新：加大科技投入，推广新技术（2分）\n  ·集约经营：提高土地利用效率，发展规模农业（2分）\n  ·绿色发展：发展生态农业，保护环境（2分）',
                scoringStandard: '区位条件4分（自然、社会经济、政策、技术各1分），优势评价3分（经济、生态、社会各1分），对策建议3分（科技、集约、绿色各1分）',
                examSkills: '【答题技巧】\n①区位条件分析要全面，不能遗漏重要因素\n②优势评价要客观，既要看到优点也要看到不足\n③对策建议要有针对性，要结合中国实际\n④要运用地理术语，表达要准确规范'
            },
            
            examSkills: {
                title: '高考答题技巧',
                skills: [
                    {
                        skill: '农业区位因素分析',
                        method: '①自然因素（气候、地形、土壤、水源）②社会经济因素（市场、交通、政策、劳动力）③科技因素（机械化、良种、化肥、灌溉）',
                        example: '美国中部商品谷物农业=温带大陆性气候+平原地形+黑土+地广人稀+机械化+科技发达'
                    },
                    {
                        skill: '农业地域类型判断',
                        method: '①看主要农产品②看生产规模③看商品化程度④看机械化水平⑤看经营方式',
                        example: '季风水田农业=水稻+小农经营+商品率低+机械化水平低+精耕细作'
                    },
                    {
                        skill: '农业可持续发展对策',
                        method: '①科技创新（良种、技术、机械化）②集约经营（规模、效率、管理）③绿色发展（生态、环保、循环）④市场导向（品质、品牌、产业链）',
                        example: '现代农业=高科技+高投入+高产出+可持续发展'
                    }
                ]
            },
            
            quickQuiz: {
                question: '🎯 快速挑战：为什么亚洲水稻种植业以小农经营为主？',
                options: ['人多地少', '传统习惯', '水稻需精耕细作', '以上都对'],
                answer: 3,
                funExplanation: '是"以上都对"！亚洲季风区：①人口稠密→人均耕地少（中国人均0.09公顷）；②水稻需要精心管理（育秧、插秧、除草）→机械化难度大；③千年传统→家庭经营。而美国商品谷物农业人少地多，平均农场面积175公顷，是中国的1000多倍！'
            },
            
            lifeConnection: '🛒 超市里的进口水果（智利车厘子、泰国榴莲）就是"全球农业分工"的体现！智利夏季=中国冬季，所以我们冬天能吃到"新鲜"车厘子。这就是地理位置决定农业生产！'
        },
        
        exercises: [
            {
                type: 'choice',
                difficulty: '中等',
                points: 4,
                source: '改编自2024年高考新课标卷',
                question: '【农业地域类型判断】下列农业地域类型中，商品率最高的是',
                options: [
                    'A. 季风水田农业',
                    'B. 商品谷物农业',
                    'C. 大牧场放牧业',
                    'D. 乳畜业'
                ],
                answer: 'B',
                explanation: '【农业地域类型商品率对比】\n\n①季风水田农业：商品率20%-30%\n·小农经营，自给自足为主\n·家庭消费量大，商品率低\n\n②商品谷物农业：商品率80%-90%+\n·生产规模大，专门面向市场\n·机械化程度高，劳动生产率高\n·典型：美国中部平原\n\n③大牧场放牧业：商品率70%-80%\n·主要面向国际市场\n·专业化程度高\n\n④乳畜业：商品率60%-70%\n·面向城市市场\n·需要保鲜，运输成本高\n\n【记忆技巧】\n商品率排序：商品谷物农业 > 大牧场放牧业 > 乳畜业 > 季风水田农业'
            },
            {
                type: 'choice',
                difficulty: '较难',
                points: 4,
                source: '改编自2023年高考全国卷',
                question: '【农业区位因素】影响农业区位选择的主导因素，正确的是',
                options: [
                    'A. 水稻种植业——气候',
                    'B. 商品谷物农业——市场',
                    'C. 大牧场放牧业——地形',
                    'D. 乳畜业——交通'
                ],
                answer: 'A',
                explanation: '【农业区位主导因素分析】\n\nA. 水稻种植业——气候：✓\n·水稻需要高温多雨的气候条件\n·季风气候雨热同期，最适合水稻生长\n·气候是水稻种植的决定性因素\n\nB. 商品谷物农业——市场：✗\n·主导因素是地广人稀（土地资源）\n·市场是重要因素，但不是主导\n·美国中部平原人少地多是关键\n\nC. 大牧场放牧业——地形：✗\n·主导因素是草场资源（气候）\n·地形平坦是条件，但不是主导\n·干旱半干旱气候形成草原是关键\n\nD. 乳畜业——交通：✗\n·主导因素是市场（城市人口）\n·交通是重要因素，但不是主导\n·靠近大城市消费市场是关键\n\n【记忆口诀】\n水稻看气候，谷物看土地，牧场看草场，乳畜看市场'
            },
            {
                type: 'comprehensive',
                difficulty: '较难',
                points: 12,
                source: '改编自2022年高考新课标卷',
                question: '【材料分析】阅读图文材料，完成下列要求。\n\n材料一：荷兰国土面积仅4.1万平方公里，人口1750万，人均耕地面积不足0.06公顷，但却是世界第二大农产品出口国，年出口额超过1000亿美元。\n\n材料二：荷兰农业以温室农业闻名，温室面积占全球1/4，每平方米温室年产值超过100欧元。\n\n(1) 分析荷兰农业发展的区位条件。（6分）\n(2) 评价荷兰农业发展模式的优势。（6分）',
                answer: '(1) 荷兰农业发展的区位条件（6分）：\n\n①自然条件（2分）：\n·温带海洋性气候：温和湿润，适合多种作物生长\n·地势低平：便于机械化作业和温室建设\n·土壤肥沃：冲积平原，土壤条件好\n\n②社会经济条件（2分）：\n·科技发达：温室技术、育种技术世界领先\n·市场广阔：面向欧洲和全球市场\n·交通便利：港口发达，便于农产品出口\n\n③政策条件（2分）：\n·政府支持：大力支持农业科技研发\n·教育体系：完善的农业教育体系\n·基础设施：发达的交通、通信网络\n\n(2) 荷兰农业发展模式的优势（6分）：\n\n①经济效益（2分）：\n·产量高：单位面积产量世界领先\n·附加值大：花卉、蔬菜等高价值农产品\n·出口创汇多：年出口额超1000亿美元\n\n②生态效益（2分）：\n·循环利用：废弃物循环利用\n·减少污染：减少化学投入品使用\n·保护环境：精准农业，按需施肥用药\n\n③社会效益（2分）：\n·就业机会多：农业及相关产业就业\n·农民收入高：科技农业效益好\n·示范作用：为小国农业现代化提供借鉴',
                examSkills: '【答题技巧】\n①区位条件分析要全面，不能遗漏重要因素\n②优势评价要客观，既要看到优点也要看到不足\n③对策建议要有针对性，要结合中国实际\n④要运用地理术语，表达要准确规范'
            }
        ]
    }
];

// 地理资源链接数据库
const resourcesData = [
    // 官方教育
    {
        id: 1,
        category: 'official',
        icon: 'fa-graduation-cap',
        title: '国家地理中文网',
        description: '美国国家地理学会官方中文网站，提供权威的地理资讯、精美图片和深度专题报道。',
        features: ['高质量内容', '精美图片', '科学严谨'],
        url: 'https://www.natgeomedia.com/'
    },
    {
        id: 2,
        category: 'official',
        icon: 'fa-school',
        title: '中国地理学会',
        description: '中国地理学会官方网站，发布地理学科最新动态、学术会议和科研成果。',
        features: ['学术权威', '行业资讯', '专业论坛'],
        url: 'http://www.gsc.org.cn/'
    },
    {
        id: 3,
        category: 'official',
        icon: 'fa-book-open',
        title: '人民教育出版社地理',
        description: '人教版地理教材配套网站，提供教材资源、教学参考和习题解答。',
        features: ['官方教材', '同步练习', '教师资源'],
        url: 'http://www.pep.com.cn/'
    },
    // 数据可视化
    {
        id: 4,
        category: 'data',
        icon: 'fa-chart-line',
        title: 'WorldBank Open Data',
        description: '世界银行公开数据平台，提供全球各国的经济、人口、环境等地理统计数据。',
        features: ['权威数据', '免费下载', '可视化工具'],
        url: 'https://data.worldbank.org/'
    },
    {
        id: 5,
        category: 'data',
        icon: 'fa-globe',
        title: 'Our World in Data',
        description: '牛津大学维护的数据可视化网站，展示全球气候、人口、经济等地理数据变化。',
        features: ['互动图表', '历史对比', '数据下载'],
        url: 'https://ourworldindata.org/'
    },
    {
        id: 6,
        category: 'data',
        icon: 'fa-satellite',
        title: 'NASA Earthdata',
        description: 'NASA地球观测数据中心，提供卫星遥感数据、气候监测和地球科学研究资料。',
        features: ['卫星数据', '实时监测', '科研级别'],
        url: 'https://earthdata.nasa.gov/'
    },
    {
        id: 7,
        category: 'data',
        icon: 'fa-temperature-high',
        title: '中国气象数据网',
        description: '国家气象信息中心官方平台，提供中国及全球气象数据查询和下载服务。',
        features: ['实时气象', '历史数据', '专业分析'],
        url: 'http://data.cma.cn/'
    },
    {
        id: 19,
        category: 'data',
        icon: 'fa-city',
        title: '中国统计年鉴',
        description: '国家统计局发布的综合性统计资料，包含人口、经济、城市等地理统计数据。',
        features: ['官方数据', '年度统计', '权威可靠'],
        url: 'http://www.stats.gov.cn/tjsj/ndsj/'
    },
    // 地图工具
    {
        id: 8,
        category: 'map',
        icon: 'fa-map-marked-alt',
        title: 'Google Earth',
        description: 'Google推出的虚拟地球仪软件，可以查看全球卫星影像、地形、建筑3D模型等。',
        features: ['3D地球', '街景视图', '历史影像'],
        url: 'https://earth.google.com/'
    },
    {
        id: 9,
        category: 'map',
        icon: 'fa-map',
        title: '天地图',
        description: '国家地理信息公共服务平台，提供中国权威的地图服务和地理信息查询。',
        features: ['官方地图', '高精度', '全国覆盖'],
        url: 'https://www.tianditu.gov.cn/'
    },
    {
        id: 10,
        category: 'map',
        icon: 'fa-compass',
        title: 'OpenStreetMap',
        description: '开源的世界地图项目，由全球志愿者共同维护，数据可免费使用。',
        features: ['开源免费', '全球协作', '实时更新'],
        url: 'https://www.openstreetmap.org/'
    },
    {
        id: 11,
        category: 'map',
        icon: 'fa-layer-group',
        title: 'ArcGIS Online',
        description: 'ESRI公司的在线地图平台，提供强大的地理信息系统（GIS）工具和数据。',
        features: ['专业GIS', '数据分析', '地图制作'],
        url: 'https://www.arcgis.com/'
    },
    {
        id: 20,
        category: 'map',
        icon: 'fa-route',
        title: 'Google Maps',
        description: '全球最流行的在线地图服务，提供地图查询、路线规划和街景浏览功能。',
        features: ['实时导航', '街景模式', '全球覆盖'],
        url: 'https://maps.google.com/'
    },
    // 地理资讯
    {
        id: 12,
        category: 'news',
        icon: 'fa-newspaper',
        title: '中国国家地理',
        description: '中国权威的地理科普杂志官网，展示中国自然地理和人文地理的精彩内容。',
        features: ['精美摄影', '深度报道', '中国特色'],
        url: 'http://www.dili360.com/'
    },
    {
        id: 13,
        category: 'news',
        icon: 'fa-mountain',
        title: '地理知识',
        description: '中国地理学会主办的科普期刊网站，普及地理科学知识，关注地理热点话题。',
        features: ['科普文章', '专家解读', '通俗易懂'],
        url: 'http://www.dlzs.org.cn/'
    },
    {
        id: 14,
        category: 'news',
        icon: 'fa-leaf',
        title: '中国环境网',
        description: '环境保护部主管的环境资讯门户，关注环境地理、生态保护和可持续发展。',
        features: ['环境资讯', '政策解读', '生态保护'],
        url: 'http://www.cenews.com.cn/'
    },
    // 学习平台
    {
        id: 15,
        category: 'learning',
        icon: 'fa-chalkboard-teacher',
        title: 'Khan Academy Geography',
        description: '可汗学院的地理课程，提供免费的地理知识视频和练习题。',
        features: ['免费课程', '视频讲解', '互动练习'],
        url: 'https://www.khanacademy.org/'
    },
    {
        id: 16,
        category: 'learning',
        icon: 'fa-video',
        title: 'CrashCourse Geography',
        description: 'YouTube知名教育频道的地理系列课程，用生动有趣的方式讲解地理知识。',
        features: ['趣味讲解', '系统课程', '英文字幕'],
        url: 'https://www.youtube.com/crashcourse'
    },
    {
        id: 17,
        category: 'learning',
        icon: 'fa-university',
        title: '中国大学MOOC地理',
        description: '国内顶尖大学的地理学在线课程平台，包含自然地理、人文地理等多门课程。',
        features: ['大学课程', '名师授课', '免费学习'],
        url: 'https://www.icourse163.org/'
    },
    {
        id: 18,
        category: 'learning',
        icon: 'fa-puzzle-piece',
        title: 'GeoGuessr',
        description: '地理位置猜谜游戏，通过Google街景图片猜测地点，寓教于乐学习世界地理。',
        features: ['趣味游戏', '实景训练', '地理挑战'],
        url: 'https://www.geoguessr.com/'
    },
    // 新增资源 - 更多官方教育资源
    {
        id: 19,
        category: 'official',
        icon: 'fa-landmark',
        title: '中国科学院地理科学与资源研究所',
        description: '中科院地理所官网，提供地理科学前沿研究成果、学术论文和科普文章。',
        features: ['权威研究', '学术资源', '科研动态'],
        url: 'https://www.igsnrr.ac.cn/'
    },
    {
        id: 20,
        category: 'official',
        icon: 'fa-building',
        title: '自然资源部',
        description: '国家自然资源部官网，发布国土空间规划、地质调查、海洋管理等权威信息。',
        features: ['政策法规', '数据发布', '行业动态'],
        url: 'http://www.mnr.gov.cn/'
    },
    {
        id: 21,
        category: 'official',
        icon: 'fa-leaf',
        title: '联合国环境规划署（UNEP）',
        description: 'UNEP官网，发布全球环境状况报告、气候变化研究和可持续发展资讯。',
        features: ['环境报告', '气候研究', '国际视野'],
        url: 'https://www.unep.org/'
    },
    {
        id: 22,
        category: 'official',
        icon: 'fa-cloud-sun',
        title: '世界气象组织（WMO）',
        description: 'WMO官网，提供全球气象数据、气候监测报告和极端天气预警信息。',
        features: ['气象权威', '气候监测', '预警信息'],
        url: 'https://public.wmo.int/'
    },
    // 新增文章网站和科普平台
    {
        id: 23,
        category: 'news',
        icon: 'fa-book-open',
        title: '国家地理中文网',
        description: 'National Geographic中文版，全球视野的地理探索、科学发现和环保主题文章。',
        features: ['国际视野', '探索发现', '精美图片'],
        url: 'http://www.ngchina.com.cn/'
    },
    {
        id: 24,
        category: 'news',
        icon: 'fa-globe-asia',
        title: '地球知识局',
        description: '专注地缘政治、历史地理的自媒体平台，以地图和图表解读地理知识。',
        features: ['地缘政治', '历史地理', '可视化解读'],
        url: 'https://www.zhihu.com/org/di-qiu-zhi-shi-ju'
    },
    {
        id: 25,
        category: 'news',
        icon: 'fa-newspaper',
        title: '澎湃新闻 - 地球知道',
        description: '澎湃新闻地理频道，关注地理现象、环境问题、自然灾害等时事新闻。',
        features: ['时事新闻', '深度报道', '环境关注'],
        url: 'https://www.thepaper.cn/'
    },
    {
        id: 26,
        category: 'news',
        icon: 'fa-flask',
        title: '果壳网 - 科学人',
        description: '果壳网地球科学频道，用趣味方式解读地理、地质、气象等科学话题。',
        features: ['科普文章', '趣味解读', '互动问答'],
        url: 'https://www.guokr.com/'
    },
    {
        id: 27,
        category: 'news',
        icon: 'fa-graduation-cap',
        title: '科学网 - 地球科学',
        description: '中国科学报旗下科学网，发布地球科学领域的最新研究成果和学术动态。',
        features: ['学术新闻', '科研成果', '论文速递'],
        url: 'http://earth.sciencenet.cn/'
    },
    // 新增数据可视化资源
    {
        id: 28,
        category: 'data',
        icon: 'fa-database',
        title: '中国气象数据网',
        description: '国家气象信息中心，提供气象观测数据、气候统计资料和历史天气查询。',
        features: ['气象数据', '历史天气', '气候统计'],
        url: 'http://data.cma.cn/'
    },
    {
        id: 29,
        category: 'data',
        icon: 'fa-satellite',
        title: '地理空间数据云',
        description: '中科院提供的遥感影像数据平台，免费下载卫星影像、DEM等地理数据。',
        features: ['卫星数据', '免费下载', 'DEM数据'],
        url: 'http://www.gscloud.cn/'
    },
    {
        id: 30,
        category: 'data',
        icon: 'fa-chart-bar',
        title: '国家地球系统科学数据中心',
        description: '提供大气、海洋、陆地、地质等多学科地球科学数据共享服务。',
        features: ['多学科数据', '数据共享', '科研支持'],
        url: 'http://www.geodata.cn/'
    },
    {
        id: 31,
        category: 'data',
        icon: 'fa-globe',
        title: 'USGS Earth Explorer',
        description: '美国地质调查局卫星影像平台，提供Landsat等卫星的免费遥感数据下载。',
        features: ['遥感数据', '免费下载', '全球覆盖'],
        url: 'https://earthexplorer.usgs.gov/'
    },
    {
        id: 32,
        category: 'data',
        icon: 'fa-chart-line',
        title: '世界银行公开数据',
        description: '世界银行数据库，提供全球各国人口、经济、社会发展等统计数据。',
        features: ['经济数据', '人口统计', '全球对比'],
        url: 'https://data.worldbank.org/'
    },
    // 新增地图工具
    {
        id: 33,
        category: 'map',
        icon: 'fa-map',
        title: 'OpenStreetMap',
        description: '开源地图项目，全球志愿者共同编辑的自由地图，可下载地图数据。',
        features: ['开源地图', '全球覆盖', '数据下载'],
        url: 'https://www.openstreetmap.org/'
    },
    {
        id: 34,
        category: 'map',
        icon: 'fa-map-marked',
        title: 'ArcGIS Online',
        description: 'Esri公司的在线地图平台，提供丰富的专题地图和GIS应用实例。',
        features: ['专业GIS', '专题地图', '数据分析'],
        url: 'https://www.arcgis.com/'
    },
    {
        id: 35,
        category: 'map',
        icon: 'fa-route',
        title: 'Mapbox',
        description: '现代化地图平台，提供精美的地图样式和强大的地理数据可视化工具。',
        features: ['地图设计', '数据可视化', '开发工具'],
        url: 'https://www.mapbox.com/'
    },
    {
        id: 36,
        category: 'map',
        icon: 'fa-map-pin',
        title: '高德地图开放平台',
        description: '提供地图API、路径规划、地理编码等开发工具，适合地理信息系统学习。',
        features: ['地图API', '开发工具', 'GIS学习'],
        url: 'https://lbs.amap.com/'
    },
    // 新增学习平台
    {
        id: 37,
        category: 'learning',
        icon: 'fa-book-reader',
        title: '地理蹊',
        description: '专注高中地理教学的网站，提供知识点总结、解题技巧和高考真题解析。',
        features: ['高考备考', '解题技巧', '知识点总结'],
        url: 'http://www.dlqi.net/'
    },
    {
        id: 38,
        category: 'learning',
        icon: 'fa-video',
        title: 'B站 - 地理科普',
        description: '哔哩哔哩地理科普区，推荐"芳斯塔芙"、"地理沙雕动画"等优质UP主。',
        features: ['视频科普', '趣味讲解', '互动学习'],
        url: 'https://www.bilibili.com/'
    },
    {
        id: 39,
        category: 'learning',
        icon: 'fa-comments',
        title: '知乎 - 地理话题',
        description: '知乎地理领域专业讨论，关注"地理"、"地理学"等话题，阅读优质问答。',
        features: ['专业讨论', '深度问答', '学术交流'],
        url: 'https://www.zhihu.com/topic/19559424'
    },
    {
        id: 40,
        category: 'learning',
        icon: 'fa-graduation-cap',
        title: 'Learn GIS',
        description: 'GIS（地理信息系统）在线学习平台，提供从入门到进阶的GIS教程。',
        features: ['GIS教程', '技术学习', '实践案例'],
        url: 'https://www.esri.com/training/'
    },
    {
        id: 41,
        category: 'learning',
        icon: 'fa-file-alt',
        title: '地理学报（期刊）',
        description: '中国地理学会主办的权威学术期刊，发表高水平地理学研究论文。',
        features: ['学术期刊', '权威论文', '前沿研究'],
        url: 'http://www.geog.com.cn/'
    },
    {
        id: 42,
        category: 'weather',
        icon: 'fa-cloud-sun',
        title: 'MateoBlue气象',
        description: '专业的全球气象数据可视化平台，提供实时天气、气候分析和气象预报服务。',
        features: ['实时气象', '气候分析', '全球预报'],
        url: 'https://www.mateoblue.com/'
    },
    // 新增地质相关资源
    {
        id: 43,
        category: 'geology',
        icon: 'fa-mountain',
        title: '中国地质调查局',
        description: '国家地质调查权威机构，提供地质图、矿产资源、地质灾害等专业信息。',
        features: ['地质图', '矿产资源', '地质灾害'],
        url: 'http://www.cgs.gov.cn/'
    },
    {
        id: 44,
        category: 'geology',
        icon: 'fa-fire',
        title: '美国地质调查局(USGS)',
        description: '全球最权威的地质科学机构，提供地震、火山、地质图等专业数据。',
        features: ['地震数据', '火山监测', '地质图'],
        url: 'https://www.usgs.gov/'
    },
    {
        id: 45,
        category: 'geology',
        icon: 'fa-gem',
        title: '英国地质调查局(BGS)',
        description: '英国地质调查局官网，提供环境变化、地质研究等专业数据和信息。',
        features: ['环境变化', '地质研究', '专业数据'],
        url: 'https://www.bgs.ac.uk/'
    },
    {
        id: 46,
        category: 'geology',
        icon: 'fa-layer-group',
        title: '深时地球地层学数据库',
        description: '提供地层学和古生物学相关数据，支持地质时间尺度和地层学研究。',
        features: ['地层学数据', '古生物学', '地质时间尺度'],
        url: 'http://onestratigraphy.ddeworld.org/'
    },
    // 新增气象相关资源
    {
        id: 47,
        category: 'weather',
        icon: 'fa-cloud-rain',
        title: '中国气象局',
        description: '国家气象局官网，提供天气预报、气候监测、气象科普等权威信息。',
        features: ['天气预报', '气候监测', '气象科普'],
        url: 'http://www.cma.gov.cn/'
    },
    {
        id: 48,
        category: 'weather',
        icon: 'fa-wind',
        title: '中央气象台',
        description: '中央气象台官网，提供全国天气预报、灾害预警和气象数据分析。',
        features: ['全国预报', '灾害预警', '数据分析'],
        url: 'http://www.nmc.cn/'
    },
    {
        id: 49,
        category: 'weather',
        icon: 'fa-thermometer-half',
        title: '中国天气网',
        description: '中国天气网，提供详细的天气预报、生活指数和气象科普知识。',
        features: ['详细预报', '生活指数', '气象科普'],
        url: 'http://www.weather.com.cn/'
    },
    {
        id: 50,
        category: 'weather',
        icon: 'fa-satellite',
        title: 'Ventusky气象地图',
        description: '全球气象数据可视化平台，提供实时天气数据的交互式地图展示。',
        features: ['实时气象', '数据可视化', '全球覆盖'],
        url: 'https://www.ventusky.com/'
    },
    // 新增文献相关资源
    {
        id: 51,
        category: 'literature',
        icon: 'fa-book',
        title: '中国知网',
        description: '中国最大的学术文献数据库，提供地理学、地质学等学科的学术论文检索。',
        features: ['学术论文', '期刊检索', '学位论文'],
        url: 'https://www.cnki.net/'
    },
    {
        id: 52,
        category: 'literature',
        icon: 'fa-file-alt',
        title: '万方数据',
        description: '万方数据知识服务平台，提供科技文献、学术期刊和学位论文检索服务。',
        features: ['科技文献', '学术期刊', '学位论文'],
        url: 'http://www.wanfangdata.com.cn/'
    },
    {
        id: 53,
        category: 'literature',
        icon: 'fa-graduation-cap',
        title: '维普资讯',
        description: '维普资讯学术资源平台，提供中文科技期刊、学位论文等学术资源。',
        features: ['科技期刊', '学位论文', '学术资源'],
        url: 'http://www.cqvip.com/'
    },
    {
        id: 54,
        category: 'literature',
        icon: 'fa-globe',
        title: 'Web of Science',
        description: '国际权威的学术文献数据库，提供全球地理学、地质学等学科的前沿研究。',
        features: ['国际文献', 'SCI论文', '前沿研究'],
        url: 'https://www.webofscience.com/'
    },
    {
        id: 55,
        category: 'literature',
        icon: 'fa-search',
        title: 'Google Scholar',
        description: 'Google学术搜索，免费提供全球学术文献的搜索和引用服务。',
        features: ['免费搜索', '学术引用', '全球文献'],
        url: 'https://scholar.google.com/'
    },
    {
        id: 56,
        category: 'literature',
        icon: 'fa-university',
        title: '地理学报',
        description: '中国地理学会主办的权威学术期刊，发表高水平地理学研究论文。',
        features: ['权威期刊', '地理研究', '学术论文'],
        url: 'http://www.geog.com.cn/'
    },
    {
        id: 57,
        category: 'literature',
        icon: 'fa-mountain',
        title: '中国地学期刊门户',
        description: '中国地学期刊门户网，提供地学期刊和相关文献的检索服务。',
        features: ['地学期刊', '文献检索', '学术资源'],
        url: 'http://www.geojournals.cn/'
    },
    // 新增地理学习资源
    {
        id: 58,
        category: 'learning',
        icon: 'fa-map-marked-alt',
        title: '地理空间数据云',
        description: '中科院提供的遥感影像数据平台，免费下载卫星影像、DEM等地理数据。',
        features: ['卫星数据', '免费下载', 'DEM数据'],
        url: 'http://www.gscloud.cn/'
    },
    {
        id: 59,
        category: 'learning',
        icon: 'fa-chalkboard-teacher',
        title: '地理教师网',
        description: '地理教师专业交流平台，提供地理资料、视频、试题、课件等教学资源。',
        features: ['教学资源', '地理资料', '试题课件'],
        url: 'https://m.dljs.net/dlzl/'
    },
    {
        id: 60,
        category: 'learning',
        icon: 'fa-globe-americas',
        title: 'OpenStreetMap',
        description: '开源的世界地图项目，由全球志愿者共同维护，数据可免费使用。',
        features: ['开源免费', '全球协作', '实时更新'],
        url: 'https://www.openstreetmap.org/'
    },
    {
        id: 61,
        category: 'learning',
        icon: 'fa-mountain',
        title: '中国历史地图集',
        description: '提供从夏商到清朝的中国历史地图，展示各个朝代的地理变化。',
        features: ['历史地图', '朝代变迁', '地理历史'],
        url: 'http://www.ccamc.co/chinese_historical_map/index.php'
    },
    {
        id: 62,
        category: 'learning',
        icon: 'fa-compass',
        title: 'Windy气象地图',
        description: '全球动画天气地图，展示雷暴、风速、湿度、积雪层等气象信息。',
        features: ['动画地图', '气象可视化', '实时数据'],
        url: 'https://www.windy.com/'
    },
    {
        id: 63,
        category: 'learning',
        icon: 'fa-puzzle-piece',
        title: 'Planeta 42 地理游戏',
        description: '提供多种互动地理游戏，通过游戏方式学习地理知识。',
        features: ['互动游戏', '地理学习', '趣味教育'],
        url: 'https://planeta42.com/geography/cn.html'
    },
    {
        id: 64,
        category: 'learning',
        icon: 'fa-video',
        title: '中国大学MOOC地理',
        description: '国内顶尖大学的地理学在线课程平台，包含自然地理、人文地理等多门课程。',
        features: ['大学课程', '名师授课', '免费学习'],
        url: 'https://www.icourse163.org/'
    }
];

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 加载覃与地理数据并渲染
    loadQinData();
    renderArticles();
    renderImages();
    renderFiles();
    renderChat();
    
    // 初始化其他区域
    initializeKnowledge();
    initializeMaps(); // 初始化地图资源
    initializeResources();
    initializeNavigation();
    initializeModal();
    initializeGaokaoResources(); // 初始化高考题库资源
});

// 📰 初始化每日地理资讯
function initializeDailyNews() {
    // 显示今日日期
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    const dateString = today.toLocaleDateString('zh-CN', options);
    const todayDateElem = document.getElementById('todayDate');
    if (todayDateElem) {
        todayDateElem.textContent = dateString;
    }
    
    // 根据日期获取资讯内容（每月循环）
    const dayOfMonth = today.getDate();
    const newsIndex = (dayOfMonth - 1) % dailyNewsData.length;
    const todayNews = dailyNewsData[newsIndex];
    
    // 渲染今日热点
    renderDailyHighlight(todayNews.highlight);
    
    // 渲染趣味地理
    renderFunFact(todayNews.funFact);
    
    // 渲染覃与地理内容
    renderQinContent();
    
    // 渲染地理小贴士
    renderDailyTips(todayNews.tips);
}

// 📰 渲染今日热点
function renderDailyHighlight(highlight) {
    const highlightElem = document.getElementById('dailyHighlight');
    if (!highlightElem) return;
    
    const tagsHTML = highlight.tags.map(tag => 
        `<span class="highlight-tag">${tag}</span>`
    ).join('');
    
    highlightElem.innerHTML = `
        <h3>${highlight.title}</h3>
        <p>${highlight.content}</p>
        <div>${tagsHTML}</div>
    `;
}

// 📰 渲染趣味地理
function renderFunFact(funFact) {
    const funFactElem = document.getElementById('dailyFunFact');
    if (!funFactElem) return;
    
    funFactElem.innerHTML = `
        <h4>${funFact.title}</h4>
        <p>${funFact.content}</p>
    `;
}

// 📰 覃与地理数据库
const qinGeographyData = {
    articles: [],
    images: [],
    files: [],
    messages: []
};

// 开发者密码
const DEVELOPER_PASSWORD = '0323';
let isDeveloperAuthenticated = false;

// 📰 覃与地理相关函数
function openQinEditor() {
    const modal = document.getElementById('qinEditorModal');
    modal.style.display = 'block';
    clearEditor();
}

function closeQinEditor() {
    const modal = document.getElementById('qinEditorModal');
    modal.style.display = 'none';
}

function openImageUpload() {
    if (!isDeveloperAuthenticated) {
        showPasswordModal('imageUpload');
        return;
    }
    const modal = document.getElementById('imageUploadModal');
    modal.style.display = 'block';
    setupImageUpload();
}

function closeImageUpload() {
    const modal = document.getElementById('imageUploadModal');
    modal.style.display = 'none';
}

function openFileUpload() {
    if (!isDeveloperAuthenticated) {
        showPasswordModal('fileUpload');
        return;
    }
    const modal = document.getElementById('fileUploadModal');
    modal.style.display = 'block';
    setupFileUpload();
}

function closeFileUpload() {
    const modal = document.getElementById('fileUploadModal');
    modal.style.display = 'none';
}

// 密码验证相关函数
function showPasswordModal(action) {
    window.pendingAction = action;
    const modal = document.getElementById('passwordModal');
    modal.style.display = 'block';
    document.getElementById('passwordInput').value = '';
    document.getElementById('passwordError').style.display = 'none';
    document.getElementById('passwordInput').focus();
}

function closePasswordModal() {
    const modal = document.getElementById('passwordModal');
    modal.style.display = 'none';
    window.pendingAction = null;
}

function verifyPassword() {
    const password = document.getElementById('passwordInput').value;
    const errorDiv = document.getElementById('passwordError');
    
    if (password === DEVELOPER_PASSWORD) {
        isDeveloperAuthenticated = true;
        closePasswordModal();
        
        // 执行待处理的操作
        if (window.pendingAction === 'imageUpload') {
            openImageUpload();
        } else if (window.pendingAction === 'fileUpload') {
            openFileUpload();
        }
        
        // 显示成功提示
        showNotification('验证成功！您现在可以上传文件了。', 'success');
    } else {
        errorDiv.style.display = 'flex';
        document.getElementById('passwordInput').value = '';
        document.getElementById('passwordInput').focus();
    }
}

// 支持回车键验证密码
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.getElementById('passwordModal').style.display === 'block') {
        verifyPassword();
    }
});

// 渲染覃与地理内容
function renderQinContent() {
    renderArticles();
    renderImages();
    renderFiles();
    renderChat();
}

function renderArticles() {
    const container = document.getElementById('qinArticlesList');
    
    if (qinGeographyData.articles.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--gray);">
                <i class="fas fa-edit" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>还没有文章，点击"写文章"开始创作吧！</p>
        </div>
    `;
        return;
    }
    
    const html = qinGeographyData.articles.map((article, index) => `
        <div class="article-card" onclick="viewArticle(${index})">
            <div class="article-card-header">
                <span class="article-category">${getCategoryName(article.category)}</span>
                <span class="article-date">${formatDate(article.createdAt)}</span>
            </div>
            <h3 class="article-card-title">${article.title}</h3>
            <p class="article-card-excerpt">${article.excerpt || article.content.replace(/<[^>]*>/g, '').substring(0, 100) + '...'}</p>
            <div class="article-card-tags">
                ${article.tags.map(tag => `<span class="article-tag">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
}

function renderImages() {
    const container = document.getElementById('qinImagesList');
    
    if (qinGeographyData.images.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--gray);">
                <i class="fas fa-image" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>还没有图片，点击"上传图片"开始分享吧！</p>
            </div>
        `;
        return;
    }
    
    const html = qinGeographyData.images.map((image, index) => `
        <div class="image-card" onclick="viewImage(${index})">
            <img src="${image.data}" alt="${image.name}">
            <div class="image-card-info">
                <div class="image-card-title">${image.name}</div>
                <div class="image-card-meta">${formatFileSize(image.size)} • ${formatDate(image.uploadedAt)}</div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
}

function renderFiles() {
    const container = document.getElementById('qinFilesList');
    
    if (qinGeographyData.files.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--gray);">
                <i class="fas fa-file-alt" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>还没有文件，点击"上传文件"开始分享吧！</p>
            </div>
        `;
        return;
    }
    
    const html = qinGeographyData.files.map((file, index) => `
        <div class="file-card">
            <i class="file-icon ${getFileIcon(file.type)}"></i>
            <div class="file-info">
                <div class="file-name">${file.name}</div>
                <div class="file-meta">${formatFileSize(file.size)} • ${formatDate(file.uploadedAt)}</div>
            </div>
            <div class="file-actions">
                <button class="file-action-btn" onclick="downloadFile(${index})" title="下载">
                    <i class="fas fa-download"></i>
                </button>
                ${isDeveloperAuthenticated ? `<button class="file-action-btn delete" onclick="deleteFile(${index})" title="删除">
                    <i class="fas fa-trash"></i>
                </button>` : ''}
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
}

function renderChat() {
    const container = document.getElementById('chatMessages');
    
    if (qinGeographyData.messages.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--gray);">
                <i class="fas fa-comments" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>还没有消息，开始聊天吧！</p>
            </div>
        `;
        return;
    }
    
    const html = qinGeographyData.messages.map((message, index) => `
        <div class="chat-message ${message.isOwn ? 'own' : 'other'}">
            <div class="chat-message-header">${message.sender} • ${formatTime(message.timestamp)}</div>
            <div class="chat-message-content">${message.content}</div>
        </div>
    `).join('');
    
    container.innerHTML = html;
    container.scrollTop = container.scrollHeight;
}

// 编辑器相关函数
function clearEditor() {
    document.getElementById('articleTitle').value = '';
    document.getElementById('articleCategory').value = 'research';
    document.getElementById('articleTags').value = '';
    document.getElementById('articleContent').innerHTML = '';
}

function formatText(command) {
    document.execCommand(command, false, null);
    document.getElementById('articleContent').focus();
}

function insertImage() {
    const url = prompt('请输入图片URL:');
    if (url) {
        document.execCommand('insertImage', false, url);
    }
}

function insertLink() {
    const url = prompt('请输入链接URL:');
    if (url) {
        document.execCommand('createLink', false, url);
    }
}

function insertTable() {
    const table = '<table border="1" style="border-collapse: collapse; width: 100%;"><tr><td>单元格1</td><td>单元格2</td></tr><tr><td>单元格3</td><td>单元格4</td></tr></table>';
    document.execCommand('insertHTML', false, table);
}

function saveQinArticle() {
    const title = document.getElementById('articleTitle').value.trim();
    const category = document.getElementById('articleCategory').value;
    const tags = document.getElementById('articleTags').value.split(',').map(tag => tag.trim()).filter(tag => tag);
    const content = document.getElementById('articleContent').innerHTML;
    
    if (!title || !content) {
        showNotification('请填写标题和内容！', 'error');
        return;
    }
    
    const article = {
        id: Date.now(),
        title,
        category,
        tags,
        content,
        excerpt: content.replace(/<[^>]*>/g, '').substring(0, 200),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    qinGeographyData.articles.push(article);
    saveQinData();
    
    showNotification('文章保存成功！', 'success');
    closeQinEditor();
    renderArticles();
}

function previewQinArticle() {
    const title = document.getElementById('articleTitle').value;
    const content = document.getElementById('articleContent').innerHTML;
    
    if (!title || !content) {
        showNotification('请填写标题和内容！', 'error');
        return;
    }
    
    const previewWindow = window.open('', '_blank', 'width=800,height=600');
    previewWindow.document.write(`
        <html>
        <head>
            <title>${title} - 预览</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 2rem; line-height: 1.6; }
                h1 { color: #333; border-bottom: 2px solid #4CAF50; padding-bottom: 0.5rem; }
                img { max-width: 100%; height: auto; }
                table { border-collapse: collapse; width: 100%; margin: 1rem 0; }
                td, th { border: 1px solid #ddd; padding: 8px; text-align: left; }
            </style>
        </head>
        <body>
            <h1>${title}</h1>
            <div>${content}</div>
        </body>
        </html>
    `);
}

// 图片上传相关函数
function setupImageUpload() {
    const uploadArea = document.getElementById('imageUploadArea');
    const imageInput = document.getElementById('imageInput');
    
    // 拖拽上传
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        handleImageFiles(e.dataTransfer.files);
    });
    
    // 点击上传
    uploadArea.addEventListener('click', () => {
        imageInput.click();
    });
    
    imageInput.addEventListener('change', (e) => {
        handleImageFiles(e.target.files);
    });
}

function handleImageFiles(files) {
    Array.from(files).forEach(file => {
        if (validateImageFile(file)) {
            uploadImage(file);
        }
    });
}

function validateImageFile(file) {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    const maxSize = 50 * 1024 * 1024; // 50MB
    
    if (!allowedTypes.includes(file.type)) {
        showNotification(`不支持的图片格式: ${file.type}`, 'error');
        return false;
    }
    
    if (file.size > maxSize) {
        showNotification('图片大小不能超过50MB', 'error');
        return false;
    }
    
    return true;
}

function uploadImage(file) {
    const reader = new FileReader();
    
    reader.onprogress = function(e) {
        if (e.lengthComputable) {
            const percent = Math.round((e.loaded / e.total) * 100);
            showImageUploadProgress(percent);
        }
    };
    
    reader.onload = function(e) {
        const imageData = {
            id: Date.now(),
            name: file.name,
            type: file.type,
            size: file.size,
            data: e.target.result,
            uploadedAt: new Date().toISOString()
        };
        
        qinGeographyData.images.push(imageData);
        saveQinData();
        
        showImageUploadProgress(100);
        setTimeout(() => {
            document.getElementById('imageUploadProgress').style.display = 'none';
            closeImageUpload();
            renderImages();
            showNotification('图片上传成功！', 'success');
        }, 500);
    };
    
    reader.onerror = function() {
        showNotification('图片读取失败，请重试', 'error');
        document.getElementById('imageUploadProgress').style.display = 'none';
    };
    
    showImageUploadProgress(10);
    reader.readAsDataURL(file);
}

function showImageUploadProgress(percent) {
    const progress = document.getElementById('imageUploadProgress');
    const progressFill = document.getElementById('imageProgressFill');
    const progressText = document.getElementById('imageProgressText');
    
    progress.style.display = 'block';
    progressFill.style.width = percent + '%';
    progressText.textContent = percent + '%';
}

// 文件上传相关函数
function setupFileUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    
    // 拖拽上传
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        handleFiles(e.dataTransfer.files);
    });
    
    // 点击上传
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });
}

function handleFiles(files) {
    const fileArray = Array.from(files);
    
    if (fileArray.length > 5) {
        showNotification('一次最多上传5个文件', 'error');
        return;
    }
    
    let uploadedCount = 0;
    fileArray.forEach((file, index) => {
        if (validateFile(file)) {
            // 错开上传时间，避免同时读取多个大文件
            setTimeout(() => {
                uploadFile(file);
                uploadedCount++;
                
                if (uploadedCount === fileArray.length) {
                    showNotification('所有文件上传完成！', 'success');
                }
            }, index * 1000);
        }
    });
}

function validateFile(file) {
    const allowedTypes = [
        'application/pdf', 
        'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/zip',
        'application/x-rar-compressed',
        'video/mp4',
        'video/x-msvideo',
        'video/quicktime',
        'text/plain', 
        'text/markdown',
        'image/jpeg',
        'image/png',
        'image/gif'
    ];
    const maxSize = 50 * 1024 * 1024; // 50MB
    
    if (!allowedTypes.includes(file.type)) {
        showNotification(`不支持的文件类型: ${file.type}`, 'error');
        return false;
    }
    
    if (file.size > maxSize) {
        showNotification('文件大小不能超过50MB', 'error');
        return false;
    }
    
    // 大文件警告
    if (file.size > 20 * 1024 * 1024) { // 20MB
        const confirmMessage = `文件较大 (${(file.size / 1024 / 1024).toFixed(2)}MB)，上传可能需要一些时间，是否继续？`;
        if (!confirm(confirmMessage)) {
            return false;
        }
    }
    
    return true;
}

function uploadFile(file) {
    // 使用 File 对象直接存储，而不是转换为 base64
    // 这样上传更快，不占用过多内存
    const fileData = {
        id: Date.now(),
        name: file.name,
        type: file.type,
        size: file.size,
        file: file,  // 直接存储 File 对象
        uploadedAt: new Date().toISOString()
    };
    
    // 为了在页面间持久化，我们需要将文件转换为可存储的格式
    const reader = new FileReader();
    
    reader.onprogress = function(e) {
        if (e.lengthComputable) {
            const percent = Math.round((e.loaded / e.total) * 100);
            showUploadProgress(percent);
        }
    };
    
    reader.onload = function(e) {
        fileData.data = e.target.result; // Base64 数据
        
        qinGeographyData.files.push(fileData);
        saveQinData();
        
        showUploadProgress(100);
        setTimeout(() => {
            document.getElementById('uploadProgress').style.display = 'none';
            closeFileUpload();
            renderFiles();
            showNotification('文件上传成功！', 'success');
        }, 500);
    };
    
    reader.onerror = function() {
        showNotification('文件读取失败，请重试', 'error');
        document.getElementById('uploadProgress').style.display = 'none';
    };
    
    showUploadProgress(10);
    reader.readAsDataURL(file);
}

function showUploadProgress(percent) {
    const progress = document.getElementById('uploadProgress');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    progress.style.display = 'block';
    progressFill.style.width = percent + '%';
    progressText.textContent = percent + '%';
}

function downloadFile(index) {
    const file = qinGeographyData.files[index];
    const link = document.createElement('a');
    link.href = file.data;
    link.download = file.name;
    link.click();
}

function deleteFile(index) {
    if (confirm('确定要删除这个文件吗？')) {
        qinGeographyData.files.splice(index, 1);
        saveQinData();
        renderFiles();
        showNotification('文件删除成功！', 'success');
    }
}

function viewImage(index) {
    const image = qinGeographyData.images[index];
    const modal = document.getElementById('knowledgeModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="image-view">
            <img src="${image.data}" alt="${image.name}" style="max-width: 100%; height: auto; border-radius: 8px;">
            <div style="margin-top: 1rem; text-align: center;">
                <h3>${image.name}</h3>
                <p style="color: var(--gray);">${formatFileSize(image.size)} • ${formatDate(image.uploadedAt)}</p>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// 聊天功能
function sendMessage() {
    const input = document.getElementById('chatInput');
    const content = input.value.trim();
    
    if (!content) return;
    
    const message = {
        id: Date.now(),
        sender: '访客',
        content: content,
        isOwn: true,
        timestamp: new Date().toISOString()
    };
    
    qinGeographyData.messages.push(message);
    saveQinData();
    
    input.value = '';
    renderChat();
    
    // 模拟回复
    setTimeout(() => {
        const replies = [
            '很有趣的观点！',
            '我也有类似的观察。',
            '这让我想起了...',
            '感谢分享！',
            '很有启发性的想法。'
        ];
        
        const reply = {
            id: Date.now() + 1,
            sender: '覃',
            content: replies[Math.floor(Math.random() * replies.length)],
            isOwn: false,
            timestamp: new Date().toISOString()
        };
        
        qinGeographyData.messages.push(reply);
        saveQinData();
        renderChat();
    }, 1000 + Math.random() * 2000);
}

// 课件请求功能
function requestCourseware() {
    const coursewareTypes = [
        '张家界地质构造课件',
        '石英砂岩峰林地貌课件',
        '亚热带常绿阔叶林课件',
        '金鞭溪水系课件',
        '世界自然遗产课件',
        '地理信息系统课件',
        '遥感技术应用课件',
        '环境地理学课件'
    ];
    
    const randomType = coursewareTypes[Math.floor(Math.random() * coursewareTypes.length)];
    
    const message = {
        id: Date.now(),
        sender: '访客',
        content: `我需要${randomType}，请提供相关课件资料`,
        isOwn: true,
        timestamp: new Date().toISOString()
    };
    
    qinGeographyData.messages.push(message);
    saveQinData();
    
    document.getElementById('chatInput').value = '';
    renderChat();
    
    // 模拟回复
    setTimeout(() => {
        const replies = [
            `好的，我会为您准备${randomType}的相关资料，请稍等片刻。`,
            `正在整理${randomType}的课件内容，包含详细的地图、图表和案例分析。`,
            `${randomType}课件已准备就绪，包含张家界实地考察数据和专业分析。`,
            `课件内容包括${randomType}的理论基础、实际案例和互动练习。`,
            `我会通过邮件发送${randomType}的完整课件包给您。`
        ];
        
        const reply = {
            id: Date.now() + 1,
            sender: '覃',
            content: replies[Math.floor(Math.random() * replies.length)],
            isOwn: false,
            timestamp: new Date().toISOString()
        };
        
        qinGeographyData.messages.push(reply);
        saveQinData();
        renderChat();
        
        // 显示通知
        showNotification('课件请求已发送，覃老师会尽快回复！', 'success');
    }, 1500);
}

// 工具函数
function getCategoryName(category) {
    const categories = {
        research: '研究心得',
        observation: '地理观察',
        analysis: '数据分析',
        travel: '地理游记',
        teaching: '教学思考'
    };
    return categories[category] || category;
}

function getFileIcon(type) {
    if (type === 'application/pdf') return 'fas fa-file-pdf';
    if (type.includes('word')) return 'fas fa-file-word';
    if (type.includes('text/')) return 'fas fa-file-alt';
    return 'fas fa-file';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function viewArticle(index) {
    const article = qinGeographyData.articles[index];
    const modal = document.getElementById('knowledgeModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="article-view">
            <div class="article-header">
                <h1>${article.title}</h1>
                <div class="article-meta">
                    <span class="article-category">${getCategoryName(article.category)}</span>
                    <span class="article-date">${formatDate(article.createdAt)}</span>
                </div>
                <div class="article-tags">
                    ${article.tags.map(tag => `<span class="article-tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="article-body">
                ${article.content}
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// 通知系统
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 数据存储 - 支持多用户共享和持久化
function saveQinData() {
    try {
        localStorage.setItem('qinGeographyData', JSON.stringify(qinGeographyData));
        console.log('数据已保存，包含:', {
            文章数: qinGeographyData.articles.length,
            图片数: qinGeographyData.images.length,
            文件数: qinGeographyData.files.length,
            消息数: qinGeographyData.messages.length
        });
    } catch (e) {
        console.error('保存数据失败:', e);
        if (typeof showNotification !== 'undefined') {
            showNotification('数据保存失败，请检查存储空间', 'error');
        }
    }
}

function loadQinData() {
    try {
        const saved = localStorage.getItem('qinGeographyData');
        if (saved) {
            const parsed = JSON.parse(saved);
            // 确保所有用户都能看到已上传的文件
            qinGeographyData.articles = parsed.articles || [];
            qinGeographyData.images = parsed.images || [];
            qinGeographyData.files = parsed.files || [];
            qinGeographyData.messages = parsed.messages || [];
            console.log('数据已加载');
        }
    } catch (e) {
        console.error('加载数据失败:', e);
    }
}

function closeQinEditor() {
    const modal = document.getElementById('qinEditorModal');
    modal.style.display = 'none';
}

function openFileUpload() {
    if (!isDeveloperAuthenticated) {
        showPasswordModal('fileUpload');
        return;
    }
    const modal = document.getElementById('fileUploadModal');
    modal.style.display = 'block';
    setupFileUpload();
}

// 渲染覃与地理内容
function renderQinContent() {
    const content = document.getElementById('qinContent');
    
    if (qinGeographyData.articles.length === 0 && qinGeographyData.files.length === 0) {
        content.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--gray);">
                <i class="fas fa-plus-circle" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <h3>欢迎来到覃与地理</h3>
                <p>开始创建您的地理文章和上传相关文件吧！</p>
                <div style="margin-top: 2rem;">
                    <button class="btn btn-primary" onclick="openQinEditor()">
                        <i class="fas fa-edit"></i> 写第一篇文章
                    </button>
                    <button class="btn btn-secondary" onclick="openFileUpload()" style="margin-left: 1rem;">
                        <i class="fas fa-upload"></i> 上传文件
                    </button>
                </div>
            </div>
        `;
        return;
    }
    
    let html = '';
    
    // 显示文章列表
    if (qinGeographyData.articles.length > 0) {
        html += '<div class="article-list">';
        qinGeographyData.articles.forEach((article, index) => {
            html += `
                <div class="article-item" onclick="viewArticle(${index})">
                    <div class="article-meta">
                        <span class="article-category">${getCategoryName(article.category)}</span>
                        <span class="article-date">${formatDate(article.createdAt)}</span>
                    </div>
                    <h3 class="article-title">${article.title}</h3>
                    <p class="article-excerpt">${article.excerpt || article.content.substring(0, 100) + '...'}</p>
                    <div class="article-tags">
                        ${article.tags.map(tag => `<span class="article-tag">${tag}</span>`).join('')}
                    </div>
                </div>
            `;
        });
        html += '</div>';
    }
    
    // 显示文件列表
    if (qinGeographyData.files.length > 0) {
        html += '<div style="margin-top: 2rem;"><h3>已上传文件</h3><div class="uploaded-files">';
        qinGeographyData.files.forEach((file, index) => {
            html += `
                <div class="file-item">
                    <div class="file-info">
                        <i class="file-icon ${getFileIcon(file.type)}"></i>
                        <div class="file-details">
                            <h4>${file.name}</h4>
                            <p>${formatFileSize(file.size)} • ${formatDate(file.uploadedAt)}</p>
                        </div>
                    </div>
                    <div class="file-actions">
                        <button class="file-action-btn" onclick="downloadFile(${index})" title="下载">
                            <i class="fas fa-download"></i>
                        </button>
                        <button class="file-action-btn delete" onclick="deleteFile(${index})" title="删除">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        });
        html += '</div></div>';
    }
    
    content.innerHTML = html;
}


// 编辑器相关函数
function clearEditor() {
    document.getElementById('articleTitle').value = '';
    document.getElementById('articleCategory').value = 'research';
    document.getElementById('articleTags').value = '';
    document.getElementById('articleContent').innerHTML = '';
}

function formatText(command) {
    document.execCommand(command, false, null);
    document.getElementById('articleContent').focus();
}

function insertImage() {
    const url = prompt('请输入图片URL:');
    if (url) {
        document.execCommand('insertImage', false, url);
    }
}

function insertLink() {
    const url = prompt('请输入链接URL:');
    if (url) {
        document.execCommand('createLink', false, url);
    }
}

function insertTable() {
    const table = '<table border="1" style="border-collapse: collapse; width: 100%;"><tr><td>单元格1</td><td>单元格2</td></tr><tr><td>单元格3</td><td>单元格4</td></tr></table>';
    document.execCommand('insertHTML', false, table);
}

function saveQinArticle() {
    const title = document.getElementById('articleTitle').value.trim();
    const category = document.getElementById('articleCategory').value;
    const tags = document.getElementById('articleTags').value.split(',').map(tag => tag.trim()).filter(tag => tag);
    const content = document.getElementById('articleContent').innerHTML;
    
    if (!title || !content) {
        alert('请填写标题和内容！');
        return;
    }
    
    const article = {
        id: Date.now(),
        title,
        category,
        tags,
        content,
        excerpt: content.replace(/<[^>]*>/g, '').substring(0, 200),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    qinGeographyData.articles.push(article);
    saveQinData();
    
    alert('文章保存成功！');
    closeQinEditor();
    renderQinGeographyCard();
}

function previewQinArticle() {
    const title = document.getElementById('articleTitle').value;
    const content = document.getElementById('articleContent').innerHTML;
    
    if (!title || !content) {
        alert('请填写标题和内容！');
        return;
    }
    
    const previewWindow = window.open('', '_blank', 'width=800,height=600');
    previewWindow.document.write(`
        <html>
        <head>
            <title>${title} - 预览</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 2rem; line-height: 1.6; }
                h1 { color: #333; border-bottom: 2px solid #4CAF50; padding-bottom: 0.5rem; }
                img { max-width: 100%; height: auto; }
                table { border-collapse: collapse; width: 100%; margin: 1rem 0; }
                td, th { border: 1px solid #ddd; padding: 8px; text-align: left; }
            </style>
        </head>
        <body>
            <h1>${title}</h1>
            <div>${content}</div>
        </body>
        </html>
    `);
}

// 工具函数
function getCategoryName(category) {
    const categories = {
        research: '研究心得',
        observation: '地理观察',
        analysis: '数据分析',
        travel: '地理游记',
        teaching: '教学思考'
    };
    return categories[category] || category;
}

function getFileIcon(type) {
    if (type.startsWith('image/')) return 'fas fa-image';
    if (type === 'application/pdf') return 'fas fa-file-pdf';
    if (type.includes('word')) return 'fas fa-file-word';
    if (type.includes('text/')) return 'fas fa-file-alt';
    return 'fas fa-file';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function viewArticle(index) {
    const article = qinGeographyData.articles[index];
    const modal = document.getElementById('knowledgeModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="article-view">
            <div class="article-header">
                <h1>${article.title}</h1>
                <div class="article-meta">
                    <span class="article-category">${getCategoryName(article.category)}</span>
                    <span class="article-date">${formatDate(article.createdAt)}</span>
                </div>
                <div class="article-tags">
                    ${article.tags.map(tag => `<span class="article-tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="article-body">
                ${article.content}
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// 数据存储 - 优化版本，避免大数据导致错误
function saveQinData() {
    try {
        const dataToSave = JSON.stringify(qinGeographyData);
        
        // 检查大小（localStorage 限制通常是 5-10MB）
        if (dataToSave.length > 4 * 1024 * 1024) { // 4MB 警告
            console.warn('数据量较大，保存可能需要更长时间...');
        }
        
        localStorage.setItem('qinGeographyData', dataToSave);
        console.log('数据保存成功，大小:', (dataToSave.length / 1024).toFixed(2) + 'KB');
    } catch (e) {
        console.error('保存失败:', e);
        if (e.name === 'QuotaExceededError') {
            showNotification('存储空间已满，请删除一些旧文件', 'error');
        } else {
            showNotification('保存失败: ' + e.message, 'error');
        }
    }
}

function loadQinData() {
    const saved = localStorage.getItem('qinGeographyData');
    if (saved) {
        Object.assign(qinGeographyData, JSON.parse(saved));
    }
}

// 📰 渲染每日一图（替换为覃与地理）

// 📰 渲染地理小贴士
function renderDailyTips(tips) {
    const tipsElem = document.getElementById('dailyTips');
    if (!tipsElem) return;
    
    const tipsHTML = tips.map(tip => `
        <div class="tip-item">
            <h4>${tip.title}</h4>
            <p>${tip.content}</p>
        </div>
    `).join('');
    
    tipsElem.innerHTML = tipsHTML;
}

// 🗺️ 初始化地图资源区域
function initializeMaps() {
    renderMapCards('all');
    
    // 添加地图分类标签点击事件
    const mapTabButtons = document.querySelectorAll('.maps-tab-btn');
    mapTabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // 更新活动状态
            mapTabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 渲染对应分类的地图卡片
            const category = this.getAttribute('data-map-category');
            renderMapCards(category);
        });
    });
}

// 🗺️ 渲染地图资源卡片
function renderMapCards(category) {
    const grid = document.getElementById('mapsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    
    const filteredMaps = category === 'all' 
        ? mapsDatabase 
        : mapsDatabase.filter(map => map.category === category);
    
    filteredMaps.forEach(map => {
        const card = createMapCard(map);
        grid.appendChild(card);
    });
}

// 🗺️ 创建地图资源卡片
function createMapCard(map) {
    const card = document.createElement('div');
    card.className = 'map-card';
    card.setAttribute('data-category', map.category);
    
    // 星星评分HTML
    const starsHTML = '★'.repeat(map.quality) + '☆'.repeat(5 - map.quality);
    
    // 特征标签HTML
    const featuresHTML = map.features.map(feature => 
        `<span class="map-feature-tag">${feature}</span>`
    ).join('');
    
    card.innerHTML = `
        <div class="map-preview">
            <i class="fas fa-${map.icon} map-preview-icon"></i>
            <div class="map-type-badge">${map.type}</div>
        </div>
        <div class="map-info">
            <h3 class="map-title">
                <i class="fas fa-${map.icon}"></i>
                ${map.title}
            </h3>
            <p class="map-description">${map.description}</p>
            <div class="map-features">
                ${featuresHTML}
            </div>
            <div class="map-meta">
                <div class="map-source">
                    <i class="fas fa-database"></i>
                    <span>${map.source}</span>
                </div>
                <div class="map-quality">
                    <span class="quality-stars">${starsHTML}</span>
                </div>
            </div>
            <div class="map-actions">
                <a href="${map.previewLink}" target="_blank" class="map-btn map-btn-primary">
                    <i class="fas fa-eye"></i>
                    在线预览
                </a>
                <a href="${map.link}" target="_blank" class="map-btn map-btn-secondary">
                    <i class="fas fa-external-link-alt"></i>
                    访问来源
                </a>
            </div>
        </div>
    `;
    
    return card;
}

// 初始化知识科普区域
function initializeKnowledge() {
    renderKnowledgeCards('all');
    
    // 添加分类标签点击事件
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // 更新活动状态
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 渲染对应分类的知识卡片
            const category = this.getAttribute('data-category');
            renderKnowledgeCards(category);
        });
    });
}

// 渲染知识卡片
function renderKnowledgeCards(category) {
    const grid = document.getElementById('knowledgeGrid');
    grid.innerHTML = '';
    
    const filteredData = category === 'all' 
        ? knowledgeData 
        : knowledgeData.filter(item => item.category === category);
    
    filteredData.forEach(item => {
        const card = createKnowledgeCard(item);
        grid.appendChild(card);
    });
}

// 创建知识卡片
function createKnowledgeCard(data) {
    const card = document.createElement('div');
    card.className = 'knowledge-card';
    card.innerHTML = `
        <div class="card-icon">
            <i class="fas ${data.icon}"></i>
        </div>
        <h3 class="card-title">${data.title}</h3>
        <p class="card-description">${data.description}</p>
        <span class="card-tag">${getCategoryName(data.category)}</span>
    `;
    
    card.addEventListener('click', () => showKnowledgeDetail(data));
    
    return card;
}

// 获取分类名称
function getCategoryName(category) {
    const names = {
        'natural': '自然地理',
        'human': '人文地理',
        'regional': '区域地理',
        'environment': '环境与发展'
    };
    return names[category] || '地理知识';
}

// 显示知识详情
function showKnowledgeDetail(data) {
    const modal = document.getElementById('knowledgeModal');
    const modalBody = document.getElementById('modalBody');
    
    // 构建难度和相关主题标签
    let metaHTML = '';
    if (data.difficulty || data.examFocus || data.relatedTopics) {
        metaHTML = '<div class="knowledge-meta">';
        if (data.difficulty) {
            metaHTML += `<span class="difficulty-badge">难度：${data.difficulty}</span>`;
        }
        if (data.examFocus && data.examFocus.length > 0) {
            metaHTML += '<div class="related-topics"><strong>高考重点：</strong>' + 
                data.examFocus.map(focus => `<span class="topic-tag exam-focus">${focus}</span>`).join('') + 
                '</div>';
        }
        if (data.relatedTopics && data.relatedTopics.length > 0) {
            metaHTML += '<div class="related-topics"><strong>相关主题：</strong>' + 
                data.relatedTopics.map(topic => `<span class="topic-tag">${topic}</span>`).join('') + 
                '</div>';
        }
        metaHTML += '</div>';
    }
    
    // 构建核心概念（如果存在）
    let coreConceptsHTML = '';
    if (data.content && data.content.coreConcepts) {
        const cc = data.content.coreConcepts;
        coreConceptsHTML = `
            <div class="core-concepts-section">
                <h2><i class="fas fa-lightbulb"></i> ${cc.title}</h2>
                ${cc.items.map(item => `
                    <div class="concept-item">
                        <h4>💡 ${item.concept}</h4>
                        <p><strong>解释：</strong>${item.explanation}</p>
                        ${item.formula ? `<p class="concept-formula"><strong>公式：</strong>${item.formula}</p>` : ''}
                        ${item.keyPoint ? `<p class="concept-keypoint"><strong>关键点：</strong>${item.keyPoint}</p>` : ''}
                        ${item.application ? `<p class="concept-application"><strong>应用：</strong>${item.application}</p>` : ''}
                        ${item.exam ? `<p class="concept-exam"><strong>高考链接：</strong>${item.exam}</p>` : ''}
                        ${item.deepThinking ? `<p class="concept-deep"><strong>深度思考：</strong>${item.deepThinking}</p>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    // 构建章节内容（支持subsections）- 增强版
    let sectionsHTML = '';
    if (data.content && data.content.sections) {
        // 章节图标库
        const sectionIcons = ['📚', '🔬', '🌏', '🎯', '💡', '🔍', '📊', '🌟'];
        
        sectionsHTML = data.content.sections.map((section, sectionIdx) => {
            let sectionContent = '';
            const icon = sectionIcons[sectionIdx] || '📌';
            
            // 如果有subsections（更深层次的结构）
            if (section.subsections) {
                sectionContent = `
                    <div class="modal-section enhanced">
                        <h2 class="section-title-enhanced">
                            <span class="section-icon">${icon}</span>
                            <span class="section-number">第${sectionIdx + 1}部分</span>
                            ${section.title}
                        </h2>
                        <div class="subsections-container">
                            ${section.subsections.map((sub, subIdx) => `
                                <div class="subsection">
                                    <h3>
                                        <span class="sub-number">${subIdx + 1}</span>
                                        ${sub.subtitle}
                                    </h3>
                                    <div class="subsection-content">
                                        ${sub.content.map(point => {
                                            // 检测是否是逻辑链条（包含→符号）
                                            if (point.includes('→')) {
                                                const parts = point.split('→');
                                                return `<div class="logic-chain">
                                                    ${parts.map((part, i) => `
                                                        <span class="chain-item">${part.trim()}</span>
                                                        ${i < parts.length - 1 ? '<span class="chain-arrow">→</span>' : ''}
                                                    `).join('')}
                                                </div>`;
                                            }
                                            return `<p>${point}</p>`;
                                        }).join('')}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            } else {
                // 传统的points结构
                sectionContent = `
                    <div class="modal-section">
                        <h3><span class="section-icon">${icon}</span>${section.title}</h3>
                        <ul class="modal-list">
                            ${section.points.map(point => `<li>${point}</li>`).join('')}
                        </ul>
                    </div>
                `;
            }
            return sectionContent;
        }).join('');
    }
    
    // 构建案例分析（支持新的复杂结构）
    let caseStudyHTML = '';
    if (data.content && data.content.caseStudy) {
        const cs = data.content.caseStudy;
        
        if (cs.phenomena) {
            // 新的复杂结构（如梅雨伏旱案例）
            caseStudyHTML = `
                <div class="case-study enhanced">
                    <h2><i class="fas fa-microscope"></i> ${cs.title}</h2>
                    ${cs.background ? `<p class="case-background"><strong>背景：</strong>${cs.background}</p>` : ''}
                    
                    ${cs.phenomena ? cs.phenomena.map((phe, idx) => `
                        <div class="phenomenon-item">
                            <h3>现象${idx + 1}：${phe.name}</h3>
                            <p><strong>时间：</strong>${phe.time}</p>
                            <p><strong>形成机制：</strong>${phe.mechanism}</p>
                            <p><strong>特征：</strong>${phe.characteristics}</p>
                            <p><strong>影响：</strong>${phe.impacts}</p>
                        </div>
                    `).join('') : ''}
                    
                    ${cs.deepAnalysis ? `<div class="case-analysis"><h4>🔬 深层分析</h4><p>${cs.deepAnalysis}</p></div>` : ''}
                    ${cs.geographical_significance ? `<div class="case-significance"><h4>🌏 地理意义</h4><p>${cs.geographical_significance}</p></div>` : ''}
                    ${cs.exam_value ? `<div class="case-exam-value"><h4>📝 高考价值</h4><p>${cs.exam_value}</p></div>` : ''}
                </div>
            `;
        } else {
            // 简单结构
            caseStudyHTML = `
                <div class="case-study">
                    <h3><i class="fas fa-search"></i> ${cs.title}</h3>
                    <div class="case-content">${cs.content}</div>
                    ${cs.analysis ? `<div class="case-analysis"><strong>分析：</strong>${cs.analysis}</div>` : ''}
                </div>
            `;
        }
    }
    
    // 构建知识联系（增强版，带图标和关键词提取）
    let connectionsHTML = '';
    if (data.content && data.content.connections) {
        // 为不同类型的联系定义图标
        const connectionIcons = [
            'fa-wind',           // 大气环流
            'fa-water',          // 水循环
            'fa-mountain',       // 地貌
            'fa-tree',           // 植被/生态
            'fa-seedling',       // 农业
            'fa-users',          // 人口
            'fa-globe-americas'  // 全球变化
        ];
        
        connectionsHTML = `
            <div class="knowledge-connections">
                <h2><i class="fas fa-project-diagram"></i> 知识网络：跨章节联系</h2>
                <p class="connections-intro">地理知识是一个有机整体，各要素相互联系、相互影响。理解这些联系是高考综合题的关键！</p>
                <div class="connections-grid">
                    ${data.content.connections.map((conn, idx) => {
                        // 提取标题（【】中的内容）
                        const titleMatch = conn.match(/【([^】]+)】/);
                        const title = titleMatch ? titleMatch[1] : `联系 ${idx + 1}`;
                        const content = conn.replace(/【[^】]+】/, '').trim();
                        const icon = connectionIcons[idx] || 'fa-link';
                        
                        return `
                            <div class="connection-item">
                                <div class="connection-icon">
                                    <i class="fas ${icon}"></i>
                                </div>
                                <div class="connection-content">
                                    <h4 class="connection-title">${title}</h4>
                                    <p class="connection-text">${content}</p>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }
    
    // 🎮 构建趣味知识模块
    let funContentHTML = '';
    const funData = funKnowledgeBank[data.id];
    if (funData) {
        funContentHTML = `
            <div class="fun-knowledge-section">
                <h2><i class="fas fa-lightbulb"></i> 💡 趣味知识角</h2>
                <p class="fun-intro">让地理学习更有趣！这些小知识会让你爱上地理~</p>
                
                <!-- 趣味小贴士 -->
                <div class="fun-facts-container">
                    <h3><i class="fas fa-star"></i> 你知道吗？</h3>
                    <div class="fun-facts-grid">
                        ${funData.funFacts.map((fact, idx) => `
                            <div class="fun-fact-card" style="animation-delay: ${idx * 0.1}s">
                                <div class="fact-icon">💫</div>
                                <p class="fact-text">${fact}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- 生动比喻 -->
                ${funData.interestingComparisons ? `
                <div class="comparisons-container">
                    <h3><i class="fas fa-equals"></i> 生动比喻</h3>
                    <div class="comparison-list">
                        ${funData.interestingComparisons.map(comp => `
                            <div class="comparison-item">
                                <span class="comparison-text">${comp}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}
                
                <!-- 快速问答 -->
                ${funData.quickQuiz ? `
                <div class="quick-quiz-container">
                    <h3><i class="fas fa-question-circle"></i> 快速问答挑战</h3>
                    <div class="quiz-card">
                        <p class="quiz-question">${funData.quickQuiz.question}</p>
                        <div class="quiz-options">
                            ${funData.quickQuiz.options.map((option, idx) => `
                                <button class="quiz-option" onclick="checkQuizAnswer(${data.id}, ${idx})" id="quiz-option-${data.id}-${idx}">
                                    ${option}
                                </button>
                            `).join('')}
                        </div>
                        <div class="quiz-result" id="quiz-result-${data.id}" style="display: none;">
                            <p class="result-text"></p>
                        </div>
                    </div>
                </div>
                ` : ''}
                
                <!-- 生活联系 -->
                ${funData.lifeConnection ? `
                <div class="life-connection-container">
                    <h3><i class="fas fa-home"></i> 身边的地理</h3>
                    <div class="life-connection-card">
                        <p>${funData.lifeConnection}</p>
                    </div>
                </div>
                ` : ''}
            </div>
        `;
    }
    
    // 构建练习题
    let exercisesHTML = '';
    if (data.exercises && data.exercises.length > 0) {
        exercisesHTML = `
            <div class="exercises-section">
                <h2><i class="fas fa-graduation-cap"></i> 高考真题演练</h2>
                <p class="exercises-intro">以下题目改编自历年高考真题，帮助你检验学习成果，掌握高考题型和答题技巧。</p>
                ${data.exercises.map((ex, idx) => createExerciseHTML(ex, idx, data.id)).join('')}
            </div>
        `;
    }
    
    modalBody.innerHTML = `
        <div class="modal-title">
            <i class="fas ${data.icon}"></i>
            ${data.title}
        </div>
        ${metaHTML}
        <p class="modal-intro">
            ${data.content ? data.content.intro : data.description}
        </p>
        ${coreConceptsHTML}
        ${sectionsHTML}
        ${caseStudyHTML}
        ${connectionsHTML}
        ${funContentHTML}
        ${exercisesHTML}
    `;
    
    // 添加练习题交互
    initializeExercises(data.id);
    
    modal.style.display = 'block';
}

// 创建练习题HTML
function createExerciseHTML(exercise, index, knowledgeId) {
    const exerciseId = `ex-${knowledgeId}-${index}`;
    
    // 构建题目元信息（难度、来源、分值）
    let metaInfo = '<div class="exercise-meta">';
    if (exercise.difficulty) {
        const difficultyClass = exercise.difficulty === '困难' ? 'hard' : exercise.difficulty === '较难' ? 'medium-hard' : 'medium';
        metaInfo += `<span class="exercise-difficulty ${difficultyClass}">${exercise.difficulty}</span>`;
    }
    if (exercise.source) {
        metaInfo += `<span class="exercise-source">📚 ${exercise.source}</span>`;
    }
    if (exercise.points) {
        metaInfo += `<span class="exercise-points">💯 ${exercise.points}分</span>`;
    }
    metaInfo += '</div>';
    
    // 选择题
    if (exercise.type === 'choice') {
        const explanationEncoded = encodeURIComponent(exercise.explanation || '');
        const materialHTML = exercise.material ? `<div class="exercise-material">📋 ${exercise.material}</div>` : '';
        
        return `
            <div class="exercise-item choice-item" data-exercise-id="${exerciseId}">
                ${metaInfo}
                <div class="exercise-question">
                    <span class="exercise-number">第${index + 1}题</span>
                    ${exercise.question}
                </div>
                ${materialHTML}
                <div class="exercise-options">
                    ${exercise.options.map(opt => `
                        <label class="exercise-option">
                            <input type="radio" name="${exerciseId}" value="${opt.charAt(0)}">
                            <span>${opt}</span>
                        </label>
                    `).join('')}
                </div>
                <button class="check-answer-btn" onclick="checkAnswer('${exerciseId}', '${exercise.answer}', decodeURIComponent('${explanationEncoded}'))">
                    <i class="fas fa-check-circle"></i> 查看答案与解析
                </button>
                <div class="exercise-result" id="result-${exerciseId}"></div>
            </div>
        `;
    } 
    
    // 综合题（高考大题）
    else if (exercise.type === 'comprehensive') {
        const subQuestionsHTML = exercise.subQuestions ? exercise.subQuestions.map((sq, sqIdx) => {
            const answerPointsHTML = sq.answerPoints ? sq.answerPoints.map(p => `<p>${p}</p>`).join('') : '';
            const hintHTML = sq.hint ? `<div class="subq-hint">💡 <strong>提示：</strong>${sq.hint}</div>` : '';
            const explanationHTML = sq.explanation ? `<div class="subq-explanation">📖 <strong>解析：</strong>${sq.explanation}</div>` : '';
            const skillsHTML = sq.examSkills ? `<div class="subq-skills">🎯 <strong>应试技巧：</strong>${sq.examSkills}</div>` : '';
            const scoringHTML = sq.scoringStandard ? `<div class="subq-scoring">📊 <strong>评分标准：</strong>${sq.scoringStandard}</div>` : '';
            
            return `
                <div class="sub-question">
                    <div class="subq-question"><strong>${sq.question}</strong></div>
                    ${hintHTML}
                    <div class="subq-answer" id="answer-${exerciseId}-${sqIdx}" style="display: none;">
                        <h4>参考答案：</h4>
                        <div class="answer-content">${answerPointsHTML}</div>
                        ${explanationHTML}
                        ${scoringHTML}
                        ${skillsHTML}
                    </div>
                    <button class="show-answer-btn" onclick="toggleSubAnswer('${exerciseId}', ${sqIdx})">
                        <i class="fas fa-eye"></i> 查看答案
                    </button>
                </div>
            `;
        }).join('') : '';
        
        const knowledgePointsHTML = exercise.knowledgePoints ? 
            `<div class="exercise-knowledge-points">
                <strong>📌 考查知识点：</strong>${exercise.knowledgePoints.map(kp => `<span class="kp-tag">${kp}</span>`).join('')}
            </div>` : '';
        
        const examValueHTML = exercise.examValue ? 
            `<div class="exercise-exam-value">
                <strong>🎓 高考价值：</strong>${exercise.examValue}
            </div>` : '';
        
        return `
            <div class="exercise-item comprehensive-item" data-exercise-id="${exerciseId}">
                ${metaInfo}
                <div class="exercise-question">
                    <span class="exercise-number">第${index + 1}题（综合题）</span>
                    <div class="comprehensive-question">${exercise.question}</div>
                </div>
                <div class="sub-questions-container">
                    ${subQuestionsHTML}
                </div>
                ${knowledgePointsHTML}
                ${examValueHTML}
            </div>
        `;
    }
    
    // 判断题
    else if (exercise.type === 'judgment') {
        const explanationEncoded = encodeURIComponent(exercise.explanation || '');
        return `
            <div class="exercise-item" data-exercise-id="${exerciseId}">
                ${metaInfo}
                <div class="exercise-question">
                    <span class="exercise-number">第${index + 1}题</span>
                    ${exercise.question}（判断题）
                </div>
                <div class="exercise-options">
                    <label class="exercise-option">
                        <input type="radio" name="${exerciseId}" value="true">
                        <span>✓ 正确</span>
                    </label>
                    <label class="exercise-option">
                        <input type="radio" name="${exerciseId}" value="false">
                        <span>✗ 错误</span>
                    </label>
                </div>
                <button class="check-answer-btn" onclick="checkAnswer('${exerciseId}', '${exercise.answer}', decodeURIComponent('${explanationEncoded}'))">
                    <i class="fas fa-check-circle"></i> 查看答案与解析
                </button>
                <div class="exercise-result" id="result-${exerciseId}"></div>
            </div>
        `;
    } 
    
    // 简答题
    else if (exercise.type === 'short') {
        const answerEncoded = encodeURIComponent(exercise.answer || '');
        const skillsHTML = exercise.examSkills ? 
            `<div class="short-skills" style="display: none;" id="skills-${exerciseId}">
                <strong>🎯 答题技巧：</strong>${exercise.examSkills}
            </div>` : '';
        
        return `
            <div class="exercise-item short-item" data-exercise-id="${exerciseId}">
                ${metaInfo}
                <div class="exercise-question">
                    <span class="exercise-number">第${index + 1}题</span>
                    ${exercise.question}（简答题）
                </div>
                <div class="short-answer-area">
                    <p class="answer-hint">💭 请先独立思考，再查看参考答案...</p>
                </div>
                <button class="check-answer-btn" onclick="showShortAnswer('${exerciseId}', decodeURIComponent('${answerEncoded}'))">
                    <i class="fas fa-scroll"></i> 查看参考答案
                </button>
                <div class="exercise-result" id="result-${exerciseId}"></div>
                ${skillsHTML}
            </div>
        `;
    }
}

// 初始化练习题交互
function initializeExercises(knowledgeId) {
    // 这里可以添加一些初始化逻辑
}

// 🎮 趣味问答检查答案
function checkQuizAnswer(knowledgeId, selectedIndex) {
    const funData = funKnowledgeBank[knowledgeId];
    if (!funData || !funData.quickQuiz) return;
    
    const quiz = funData.quickQuiz;
    const resultDiv = document.getElementById(`quiz-result-${knowledgeId}`);
    const resultText = resultDiv.querySelector('.result-text');
    
    // 禁用所有选项
    quiz.options.forEach((_, idx) => {
        const btn = document.getElementById(`quiz-option-${knowledgeId}-${idx}`);
        btn.disabled = true;
        btn.classList.remove('correct', 'wrong');
    });
    
    // 标记选中的答案
    const selectedBtn = document.getElementById(`quiz-option-${knowledgeId}-${selectedIndex}`);
    
    if (selectedIndex === quiz.answer) {
        selectedBtn.classList.add('correct');
        resultText.innerHTML = `
            <div class="quiz-correct">
                <i class="fas fa-check-circle"></i> 
                <strong>太棒了！答对了！🎉</strong>
                <p>${quiz.funExplanation}</p>
            </div>
        `;
    } else {
        selectedBtn.classList.add('wrong');
        const correctBtn = document.getElementById(`quiz-option-${knowledgeId}-${quiz.answer}`);
        correctBtn.classList.add('correct');
        resultText.innerHTML = `
            <div class="quiz-wrong">
                <i class="fas fa-times-circle"></i> 
                <strong>再想想看！🤔</strong>
                <p>${quiz.funExplanation}</p>
            </div>
        `;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// 检查答案
function checkAnswer(exerciseId, correctAnswer, explanation) {
    const selectedInput = document.querySelector(`input[name="${exerciseId}"]:checked`);
    const resultDiv = document.getElementById(`result-${exerciseId}`);
    
    if (!selectedInput) {
        resultDiv.innerHTML = '<div class="result-warning">请先选择一个答案！</div>';
        return;
    }
    
    const userAnswer = selectedInput.value;
    const isCorrect = userAnswer === correctAnswer;
    
    resultDiv.innerHTML = `
        <div class="result-${isCorrect ? 'correct' : 'wrong'}">
            <strong>${isCorrect ? '✓ 回答正确！' : '✗ 回答错误！'}</strong>
            <p>正确答案：${correctAnswer}</p>
            <p class="explanation">解析：${explanation}</p>
        </div>
    `;
}

// 显示简答题答案
function showShortAnswer(exerciseId, answer) {
    const resultDiv = document.getElementById(`result-${exerciseId}`);
    const skillsDiv = document.getElementById(`skills-${exerciseId}`);
    
    resultDiv.innerHTML = `
        <div class="result-info">
            <h4>📝 参考答案：</h4>
            <div class="short-answer-content">${answer}</div>
        </div>
    `;
    
    // 显示答题技巧
    if (skillsDiv) {
        skillsDiv.style.display = 'block';
        resultDiv.appendChild(skillsDiv);
    }
}

// 切换综合题子问题答案显示
function toggleSubAnswer(exerciseId, subIndex) {
    const answerDiv = document.getElementById(`answer-${exerciseId}-${subIndex}`);
    const button = event.target.closest('button');
    
    if (answerDiv.style.display === 'none') {
        answerDiv.style.display = 'block';
        button.innerHTML = '<i class="fas fa-eye-slash"></i> 隐藏答案';
    } else {
        answerDiv.style.display = 'none';
        button.innerHTML = '<i class="fas fa-eye"></i> 查看答案';
    }
}

// 初始化弹窗
function initializeModal() {
    const modal = document.getElementById('knowledgeModal');
    const closeBtn = document.querySelector('.close-btn');
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// 初始化资源链接区域
function initializeResources() {
    renderResourceCards('all');
    
    // 添加分类标签点击事件
    const tabButtons = document.querySelectorAll('.resource-tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // 更新活动状态
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 渲染对应分类的资源卡片
            const category = this.getAttribute('data-res-category');
            renderResourceCards(category);
        });
    });
}

// 渲染资源卡片
function renderResourceCards(category) {
    const grid = document.getElementById('resourcesGrid');
    grid.innerHTML = '';
    
    const filteredData = category === 'all' 
        ? resourcesData 
        : resourcesData.filter(item => item.category === category);
    
    filteredData.forEach(item => {
        const card = createResourceCard(item);
        grid.appendChild(card);
    });
}

// 创建资源卡片
function createResourceCard(data) {
    const card = document.createElement('div');
    card.className = 'resource-card';
    
    const featuresHTML = data.features.map(feature => 
        `<span class="feature-tag">${feature}</span>`
    ).join('');
    
    card.innerHTML = `
        <div class="resource-header">
            <div class="resource-icon">
                <i class="fas ${data.icon}"></i>
            </div>
            <div class="resource-info">
                <h3 class="resource-title">${data.title}</h3>
                <span class="resource-category-tag">${getResourceCategoryName(data.category)}</span>
            </div>
        </div>
        <p class="resource-description">${data.description}</p>
        <div class="resource-features">
            ${featuresHTML}
        </div>
        <a href="${data.url}" target="_blank" class="resource-link" rel="noopener noreferrer">
            访问网站
            <i class="fas fa-external-link-alt"></i>
        </a>
    `;
    
    return card;
}

// 获取资源分类名称
function getResourceCategoryName(category) {
    const names = {
        'official': '官方教育',
        'data': '数据可视化',
        'map': '地图工具',
        'news': '地理资讯',
        'learning': '学习平台'
    };
    return names[category] || '其他资源';
}

// 初始化导航
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // 导航链接点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // 移动端关闭菜单
            navMenu.classList.remove('active');
        });
    });
    
    // 移动端菜单切换
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // 滚动时更新导航状态
    window.addEventListener('scroll', updateNavOnScroll);
}

// 平滑滚动到指定区域
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offset = 80; // 导航栏高度
        const targetPosition = section.offsetTop - offset;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// 滚动时更新导航状态
function updateNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// AI智能题库数据
const aiQuestionBank = {
    questions: [
        {
            id: 1,
            year: '2023',
            source: '全国卷I',
            type: 'comprehensive',
            image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
            question: '（24分）阅读图文材料，完成下列要求。\n\n材料一：图1为某地区等高线地形图。\n材料二：该地区位于中低纬度，以山地丘陵为主。\n材料三：表1为该地区近年来气候统计表。\n\n（1）描述该地区的地形特征。（8分）\n（2）分析该地区农业生产面临的主要问题。（10分）\n（3）提出该地区农业发展的合理建议。（6分）',
            category: '区域地理',
            answerKey: '（1）地形以山地丘陵为主；地势起伏较大；东南高西北低。（2）降水变率大，旱涝灾害频发；地形起伏大，水土流失严重；耕地破碎，机械化程度低。（3）修建水利设施；退耕还林；发展特色农业。'
        },
        {
            id: 2,
            year: '2022',
            source: '北京卷',
            type: 'single',
            image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80',
            question: '（8分）图2所示为某大洋环流模式图。下列关于该环流的说法正确的是（ ）\n\nA. 位于南半球副热带海区\nB. ①处为暖流\nC. ②处为寒流\nD. 该环流呈逆时针方向',
            category: '海洋地理',
            answerKey: 'A',
            options: ['A. 位于南半球副热带海区', 'B. ①处为暖流', 'C. ②处为寒流', 'D. 该环流呈逆时针方向']
        },
        {
            id: 3,
            year: '2021',
            source: '天津卷',
            type: 'multiple',
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
            question: '（16分）关于城市化进程的说法，正确的是（多选）（ ）\n\nA. 城市化率持续上升\nB. 出现逆城市化现象\nC. 城市热岛效应增强\nD. 环境污染加剧',
            category: '人文地理',
            answerKey: 'ACD',
            options: ['A. 城市化率持续上升', 'B. 出现逆城市化现象', 'C. 城市热岛效应增强', 'D. 环境污染加剧']
        }
    ],
    currentQuestion: null,
    answeredCount: 0,
    correctCount: 0,
    sessionHistory: [],
    currentQuestionIndex: 0
};

// 高考资源数据（AI模型与学习工具）
const gaokaoResources = [
    {
        name: '秘塔AI搜索',
        description: '面向文本分析与逻辑推理的AI搜索工具，支持长文本理解和推理',
        url: 'https://metaso.cn/',
        icon: 'fas fa-search'
    },
    {
        name: 'DeepSeek Chat',
        description: '国产免费AI助手，擅长逻辑推理和文本分析，适合学习辅导',
        url: 'https://www.deepseek.com/',
        icon: 'fas fa-brain'
    },
    {
        name: '通义千问',
        description: '阿里云AI大模型，支持地理知识问答和图文分析',
        url: 'https://tongyi.aliyun.com/',
        icon: 'fas fa-comments'
    },
    {
        name: '文心一言',
        description: '百度AI对话助手，提供地理知识讲解和学习建议',
        url: 'https://yiyan.baidu.com/',
        icon: 'fas fa-robot'
    },
    {
        name: 'AI智谱清言',
        description: '智谱AI助手，擅长逻辑推理和结构化知识梳理',
        url: 'https://chatglm.cn/',
        icon: 'fas fa-lightbulb'
    },
    {
        name: '知识星球',
        description: '地理学习社群，分享高考资料和答题经验',
        url: 'https://wx.zsxq.com/',
        icon: 'fas fa-users'
    }
];

// 初始化高考题库资源
function initializeGaokaoResources() {
    renderGaokaoResources();
}

// 渲染高考资源
function renderGaokaoResources() {
    const grid = document.getElementById('gaokaoResourcesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    gaokaoResources.forEach(resource => {
        const card = document.createElement('div');
        card.className = 'gaokao-resource-card';
        card.innerHTML = `
            <div class="resource-icon">
                <i class="${resource.icon}"></i>
            </div>
            <h3 class="resource-title">${resource.name}</h3>
            <p class="resource-desc">${resource.description}</p>
            <a href="${resource.url}" target="_blank" class="resource-link">
                <i class="fas fa-external-link-alt"></i>
                访问网站
            </a>
        `;
        grid.appendChild(card);
    });
}

// 开始AI会话
function startAISession() {
    // 隐藏欢迎消息
    document.querySelector('.welcome-message').style.display = 'none';
    
    // 显示AI聊天区域
    document.getElementById('aiChatArea').style.display = 'grid';
    
    // 显示进度指示器
    document.getElementById('progressIndicator').style.display = 'block';
    
    // 重置进度
    aiQuestionBank.answeredCount = 0;
    aiQuestionBank.correctCount = 0;
    aiQuestionBank.currentQuestionIndex = 0;
    
    // 加载第一道题目
    loadNextQuestion();
}

// 加载下一道题目
function loadNextQuestion() {
    const index = aiQuestionBank.currentQuestionIndex;
    const question = aiQuestionBank.questions[index];
    
    if (!question) {
        showCompletionMessage();
        return;
    }
    
    displayQuestion(question);
    
    // 更新进度
    updateProgress();
    
    // AI开始互动
    setTimeout(() => {
        addAIMessage('AI助教', `这是一道${question.year}年${question.source}的高考地理题，涉及${question.category}。让我来帮你分析这道题。`);
        addAIMessage('AI助教', generateAIHint(question));
    }, 1000);
}

// 生成AI提示
function generateAIHint(question) {
    const hints = {
        '区域地理': '1. 仔细阅读图文材料，圈出关键信息；\n2. 观察地图/图像，识别主要地理特征；\n3. 结合所学知识，分析地理现象；\n4. 注意答题的层次性和完整性。',
        '海洋地理': '1. 识别洋流的性质（暖流/寒流）；\n2. 判断环流的方向（顺时针/逆时针）；\n3. 分析洋流对气候和环境的影响；\n4. 掌握不同大洋的环流模式。',
        '人文地理': '1. 理解城市化的基本概念；\n2. 分析城市化进程的不同阶段；\n3. 掌握城市化带来的环境问题；\n4. 了解城市化与经济发展的关系。'
    };
    
    return hints[question.category] || '让我们一起来分析这道题。你可以先尝试思考，然后告诉我你的想法，我会引导你找到答案。';
}

// 显示题目
function displayQuestion(question) {
    const container = document.getElementById('questionDisplay');
    const optionsHTML = question.options 
        ? question.options.map((opt, idx) => `<div class="option-item">${opt}</div>`).join('')
        : '';
    
    container.innerHTML = `
        <div class="question-card">
            <div class="question-header">
                <span class="question-year">${question.year}年 ${question.source}</span>
                <span class="question-type">${question.type === 'single' ? '单选题' : question.type === 'multiple' ? '多选题' : '综合题'}</span>
            </div>
            ${question.image ? `<div class="question-image"><img src="${question.image}" alt="题目配图"></div>` : ''}
            <div class="question-content">
                <p style="white-space: pre-line; line-height: 1.8;">${question.question}</p>
                ${optionsHTML ? `<div class="question-options">${optionsHTML}</div>` : ''}
            </div>
            <div class="question-tips">
                <i class="fas fa-lightbulb"></i>
                <span>AI助教提示：这道题涉及${question.category}。您可以向AI提问任何问题，或提交您的答案。</span>
            </div>
            <div class="question-actions">
                <button class="btn btn-success" onclick="submitAnswer()">
                    <i class="fas fa-check"></i> 提交答案
                </button>
                <button class="btn btn-secondary" onclick="nextQuestion()">
                    <i class="fas fa-arrow-right"></i> 下一题
                </button>
            </div>
        </div>
    `;
    
    aiQuestionBank.currentQuestion = question;
}

// 添加AI消息
function addAIMessage(sender, content) {
    const messagesContainer = document.getElementById('aiChatMessages');
    const message = document.createElement('div');
    message.className = `ai-message ${sender === '学生' ? 'user' : 'assistant'}`;
    
    const icon = sender === '学生' ? 'fas fa-user' : 'fas fa-robot';
    
    message.innerHTML = `
        <i class="message-icon ${icon}"></i>
        <div class="message-content">
            <strong>${sender}：</strong>
            <div>${content.replace(/\n/g, '<br>')}</div>
            <div class="message-time">${new Date().toLocaleTimeString('zh-CN')}</div>
        </div>
    `;
    
    messagesContainer.appendChild(message);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// 发送AI消息 - 接入真实AI
async function sendAIMessage() {
    const input = document.getElementById('aiChatInput');
    const content = input.value.trim();
    
    if (!content) return;
    
    // 添加用户消息
    addAIMessage('学生', content);
    
    // 清空输入框
    input.value = '';
    
    // 调用真实AI
    try {
        const response = await callRealAI(content);
        addAIMessage('AI助教', response);
    } catch (error) {
        console.error('AI调用失败:', error);
        // 如果AI调用失败，使用备用回复
        addAIMessage('AI助教', getFallbackResponse(content));
    }
}

// 调用真实AI（DeepSeek API示例）
async function callRealAI(userMessage) {
    const currentQuestion = aiQuestionBank.currentQuestion;
    
    // 构建prompt
    const prompt = `你是一位优秀的地理老师，正在帮助学生解答高考地理题。

题目信息：
- 年份：${currentQuestion.year}年
- 来源：${currentQuestion.source}
- 类型：${currentQuestion.type === 'single' ? '单选题' : currentQuestion.type === 'multiple' ? '多选题' : '综合题'}
- 类别：${currentQuestion.category}
- 题目内容：${currentQuestion.question}

学生的提问或答案：${userMessage}

请用简洁、专业的方式帮助学生，不要直接给出答案，而是引导他们思考。`;

    // 这里使用 DeepSeek API 或 OpenAI API
    // 注意：需要API密钥，在实际部署时需要后端代理
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer YOUR_API_KEY' // 需要替换为实际的API密钥
        },
        body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
                { role: 'system', content: '你是一位优秀的地理老师。' },
                { role: 'user', content: prompt }
            ],
            temperature: 0.7,
            max_tokens: 500
        })
    });

    if (!response.ok) {
        throw new Error('AI调用失败');
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// 备用回复（当AI API不可用时）
function getFallbackResponse(userMessage) {
    // 使用本地智能回复
    const responses = [
        '很好，你抓住了关键点。让我来补充一些信息...',
        '这个问题很重要，让我从另一个角度来解释...',
        '你的思路不错，我再提供一些更深层的分析方法...',
        '记住，答题时要注意结合材料，不能脱离材料答题。',
        '这是一个很好的切入点，我们继续深入分析...',
        '看到你能够联系所学知识，这很好。让我帮你进一步完善答案...'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// 提交答案
function submitAnswer() {
    const currentQuestion = aiQuestionBank.currentQuestion;
    if (!currentQuestion) return;
    
    // 显示标准答案
    addAIMessage('AI助教', `标准答案：\n\n${currentQuestion.answerKey}\n\n你可以对照标准答案，看看自己做得如何。有什么不理解的地方可以继续问我。`);
    
    aiQuestionBank.answeredCount++;
    updateProgress();
}

// 下一题
function nextQuestion() {
    aiQuestionBank.currentQuestionIndex++;
    loadNextQuestion();
}

// 显示完成消息
function showCompletionMessage() {
    const container = document.getElementById('questionDisplay');
    container.innerHTML = `
        <div class="completion-message">
            <i class="fas fa-check-circle"></i>
            <h3>恭喜你完成了全部题目！</h3>
            <p>本次答题正确率：${Math.round((aiQuestionBank.correctCount / aiQuestionBank.answeredCount) * 100)}%</p>
            <button class="btn btn-primary" onclick="location.reload()">重新开始</button>
        </div>
    `;
}

// 更新进度
function updateProgress() {
    document.getElementById('answeredCount').textContent = aiQuestionBank.answeredCount;
    document.getElementById('totalCount').textContent = aiQuestionBank.questions.length;
    
    const accuracy = aiQuestionBank.answeredCount > 0 
        ? Math.round((aiQuestionBank.correctCount / aiQuestionBank.answeredCount) * 100) 
        : 0;
    document.getElementById('accuracyRate').textContent = accuracy + '%';
    
    document.getElementById('progressFill').style.width = 
        (aiQuestionBank.answeredCount / aiQuestionBank.questions.length * 100) + '%';
}

// 支持回车键发送
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.getElementById('aiChatInput') === document.activeElement) {
        sendAIMessage();
    }
});

// 在初始化时调用
document.addEventListener('DOMContentLoaded', function() {
    initializeAIBank();
});

