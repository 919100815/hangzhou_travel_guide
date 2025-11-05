// 等待页面加载完成
window.addEventListener('DOMContentLoaded', function() {
    // 初始化地图
    initMap();
    
    // 添加卡片点击效果
    addCardEffects();
    
    // 平滑滚动
    smoothScroll();
});

// 初始化高德地图
function initMap() {
    // 模拟地图数据（实际使用时需要替换为真实的高德地图API调用）
    const mapContainer = document.getElementById('map-container');
    
    // 由于高德地图需要API key，这里我们先创建一个模拟地图
    // 在实际使用时，取消下面的注释并替换YOUR_AMAP_KEY
    
    /*
    // 初始化地图实例
    const map = new AMap.Map('map-container', {
        center: [120.146352, 30.245577], // 杭州西湖中心点
        zoom: 12,
        viewMode: '3D'
    });
    
    // 景点坐标数据
    const attractions = [
        {name: '断桥残雪', location: [120.143853, 30.259076], day: 1},
        {name: '白堤', location: [120.147456, 30.255451], day: 1},
        {name: '平湖秋月', location: [120.148352, 30.252271], day: 1},
        {name: '楼外楼', location: [120.146835, 30.249861], day: 1},
        {name: '孤山公园', location: [120.145352, 30.248577], day: 1},
        {name: '湖滨码头', location: [120.147352, 30.244577], day: 1},
        {name: '灵隐寺', location: [120.107352, 30.246577], day: 2},
        {name: '飞来峰', location: [120.105352, 30.245577], day: 2},
        {name: '绿茶餐厅', location: [120.117352, 30.247577], day: 2},
        {name: '龙井村', location: [120.137352, 30.196577], day: 2},
        {name: '西溪湿地', location: [120.087352, 30.246577], day: 3},
        {name: '知味观', location: [120.149352, 30.252577], day: 3},
        {name: '河坊街', location: [120.149352, 30.241577], day: 3},
        {name: '清河坊', location: [120.147352, 30.239577], day: 3}
    ];
    
    // 为每个景点添加标记
    attractions.forEach(attraction => {
        // 根据天数设置不同的标记颜色
        let markerColor = '#3498db'; // 第一天蓝色
        if (attraction.day === 2) markerColor = '#2ecc71'; // 第二天绿色
        if (attraction.day === 3) markerColor = '#e74c3c'; // 第三天红色
        
        // 创建标记
        const marker = new AMap.Marker({
            position: attraction.location,
            title: attraction.name,
            label: {
                content: attraction.name,
                direction: 'top'
            },
            icon: new AMap.Icon({
                size: new AMap.Size(30, 30),
                image: `https://webapi.amap.com/theme/v1.3/markers/n/mark_${markerColor.replace('#', '')}_s.png`
            })
        });
        
        marker.setMap(map);
    });
    
    // 绘制路线
    // 第一天路线
    const day1Path = attractions
        .filter(a => a.day === 1)
        .map(a => a.location);
    
    const day1Polyline = new AMap.Polyline({
        path: day1Path,
        strokeColor: '#3498db',
        strokeWeight: 6,
        strokeStyle: 'solid',
        lineJoin: 'round'
    });
    day1Polyline.setMap(map);
    
    // 第二天路线
    const day2Path = attractions
        .filter(a => a.day === 2)
        .map(a => a.location);
    
    const day2Polyline = new AMap.Polyline({
        path: day2Path,
        strokeColor: '#2ecc71',
        strokeWeight: 6,
        strokeStyle: 'solid',
        lineJoin: 'round'
    });
    day2Polyline.setMap(map);
    
    // 第三天路线
    const day3Path = attractions
        .filter(a => a.day === 3)
        .map(a => a.location);
    
    const day3Polyline = new AMap.Polyline({
        path: day3Path,
        strokeColor: '#e74c3c',
        strokeWeight: 6,
        strokeStyle: 'solid',
        lineJoin: 'round'
    });
    day3Polyline.setMap(map);
    */
    
    // 模拟地图内容
    mapContainer.innerHTML = `
        <div style="width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; background: #e6f3ff;">
            <div style="text-align: center; padding: 2rem;">
                <i class="fas fa-map-marked-alt" style="font-size: 4rem; color: #3498db; margin-bottom: 1rem;"></i>
                <h3>高德地图展示区域</h3>
                <p>实际使用时，请在HTML中替换YOUR_AMAP_KEY为您的高德地图API密钥</p>
                <p style="margin-top: 2rem; font-size: 0.9rem; color: #666;">
                    <strong>路线说明：</strong><br>
                    <span style="color: #3498db;">🟦 第一天：西湖经典景点</span><br>
                    <span style="color: #2ecc71;">🟩 第二天：灵隐寺与龙井茶园</span><br>
                    <span style="color: #e74c3c;">🟥 第三天：西溪湿地与河坊街</span>
                </p>
            </div>
        </div>
    `;
}

// 添加卡片点击效果
function addCardEffects() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        });
        
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            alert(`您选择了：${title}\n实际应用中可以跳转到该景点的详细信息页面`);
        });
    });
}

// 平滑滚动
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 为表格添加响应式处理
    const tables = document.querySelectorAll('.schedule-table');
    tables.forEach(table => {
        if (window.innerWidth < 768) {
            table.style.fontSize = '0.8rem';
        }
        
        window.addEventListener('resize', function() {
            if (window.innerWidth < 768) {
                table.style.fontSize = '0.8rem';
            } else {
                table.style.fontSize = '1rem';
            }
        });
    });
}

// 天气图标映射
function getWeatherIcon(weather) {
    const iconMap = {
        '晴': 'fas fa-sun',
        '多云': 'fas fa-cloud',
        '阴': 'fas fa-cloud-sun',
        '小雨': 'fas fa-cloud-rain',
        '中雨': 'fas fa-cloud-showers-heavy',
        '大雨': 'fas fa-cloud-showers-heavy',
        '雷阵雨': 'fas fa-bolt',
        '雪': 'fas fa-snowflake'
    };
    
    return iconMap[weather] || 'fas fa-question';
}