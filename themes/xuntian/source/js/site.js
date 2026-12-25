(function() {
  var copy = {
    zh: {
      'brand.tagline': 'engineer / photographer',
      'nav.home': '首页',
      'nav.writing': '文章',
      'nav.photography': '摄影',
      'nav.resume': '简历',
      'home.name': '饶巡天',
      'home.status': '写软件，也拍照。',
      'home.lede': '我关注产品级后端服务、平台工程和工程效率，也曾做过搜索推荐。也用相机记录街道、晨昏、自然光，以及那些不太会重复出现的瞬间。',
      'home.resume': '看简历',
      'home.photos': '看摄影',
      'home.notes': '读文章',
      'home.stats.microsoft': '加入微软',
      'home.stats.posts': '篇文章',
      'home.stats.frames': '张精选照片',
      'home.about.title': '一个工程师和摄影师的工作台',
      'home.about.body': '这个站点不是简历的包装壳，而是一个更长期的索引。代码、系统、写作、城市和影像放在同一个空间里：技术页面保持密度，摄影页面保留呼吸感。',
      'home.metric.backend': '后端服务、平台能力、数据流和质量验证。',
      'home.metric.camera': '街头、晨昏和自然光，替普通日子留档。',
      'home.writing.title': '最近仍值得翻的几篇',
      'home.note.one': '资源、调度与通信的面试常客。',
      'home.note.two': '从 OSI 到 TCP/IP，把基础问题串起来。',
      'home.note.three': '从北京、武汉到上海，一点生活侧写。',
      'home.photo.title': '一些低饱和的清晨',
      'home.photo.body': '照片像另一种 commit log，只是记录的不是代码，而是光线经过的方式。',
      'home.resume.link': '查看在线简历',
      'resume.title': '在线简历',
      'resume.role': '软件工程师 · 后端服务 / 平台工程',
      'resume.summary': '计算机技术硕士，现居上海，任职于微软。2021 年起先后参与 Microsoft Purview Integration Runtime 的计算基础设施，以及 Outlook Copilot 相关后端服务；再往前有视频推荐与搜索的实习经历。习惯把复杂需求拆成可交付、可维护、可验证的工程链路。',
      'resume.location': '中国上海 / 武汉',
      'resume.profile.title': '个人概览',
      'resume.profile.one.title': '服务工程',
      'resume.profile.one.body': '面向真实产品场景做后端服务，包括 Outlook Copilot 相关的邮件与附件处理，以及更早的平台服务；关注接口、数据流、异常处理、上线验证和长期维护。',
      'resume.profile.two.title': '平台工程',
      'resume.profile.two.body': '在 Microsoft Purview Integration Runtime 上做过任务路由、跨区域调度、跨云支持和 Kubernetes 集群升级，并把监控、回归检测和质量工具接入日常交付。',
      'resume.profile.three.title': '推荐与搜索',
      'resume.profile.three.body': '在 OPPO 视频推荐与搜索实习中积累召回、排序、模型服务和数据处理经验。',
      'resume.experience.title': '工作经历',
      'resume.present': '至今',
      'resume.microsoft.ols.title': '微软 · Outlook Copilot Service',
      'resume.microsoft.ols.role': '软件工程师 · Outlook Copilot Service · 上海',
      'resume.microsoft.ols.one': '参与 Outlook Copilot 相关后端服务，负责邮件与附件获取、长文本处理，以及消息和日历类附件的摘要与问答。',
      'resume.microsoft.ols.two': '将长邮件与附件的 token 截断方案发布到正式环境，使附件截断率从约 13% 降到约 5.6%，明确查询场景下的邮件截断率从 1.5% 降到接近 0。',
      'resume.microsoft.ols.three': '在敏感标签与邮件/附件获取相关问题上承担团队内的主要接口，直接处理 5 起相关事故，并从另外 4 起中补充理解；识别 5 个问题，其中 3 个通过修复或跨团队沟通落地。',
      'resume.microsoft.ir.title': '微软 · Microsoft Purview Integration Runtime',
      'resume.microsoft.ir.role': '软件工程师 · Microsoft Purview 计算基础设施（Integration Runtime）· 上海',
      'resume.microsoft.ir.one': '参与 Microsoft Purview Integration Runtime 的计算基础设施与工作负载服务，覆盖任务路由、跨区域调度，以及从 Azure 到 AWS 的跨云支持。',
      'resume.microsoft.ir.two': '推动 AKS / EKS 升级的工具和流程：编写升级工具、制定常规升级计划、检查废弃的 Kubernetes API，并协助所负责集群完成自动升级。',
      'resume.microsoft.ir.three': '修复心跳或保活失败导致的任务重复领取问题，使运行超过一天的任务「恰好执行一次」的成功率从 94.44% 提升到 99.18%，并补上回归检测与告警。',
      'resume.microsoft.ir.four': '把代码覆盖率和静态分析接入研发流程，Compute_Infra 仓库的严重或阻断问题从 600 以上降到 120 以下，覆盖率提升到 60% 以上。',
      'resume.oppo.team': '算法技术团队',
      'resume.oppo.role': '后端研发实习生',
      'resume.oppo.one': '负责视频推荐与搜索系统的后端开发和维护，覆盖召回、排序、序列化与反序列化等链路。',
      'resume.oppo.two': '将线下模型依赖的 TensorFlow 环境打包为动态链接库，支持线上模型链路调用。',
      'resume.oppo.three': '基于 protobuf 构造用户请求数据并进行压力测试，辅助验证模型服务表现和请求处理流程。',
      'resume.education.title': '教育经历',
      'resume.edu.hust': '华中科技大学',
      'resume.edu.hust.meta': '计算机技术 · 硕士',
      'resume.edu.ynufe': '云南财经大学',
      'resume.edu.ynufe.meta': '物联网工程 · 本科',
      'resume.skills.title': '技术能力',
      'photo.title': '一些清晨、街道，以及别处的黄昏。',
      'photo.subject': '街头、晨昏、路过的树影和不太起眼的城市角落。',
      'photo.rhythm': '少一点摆拍，多一点观察；照片像技术笔记之外的生活索引。',
      'photo.current': '这一组是 2025 年 10 月在胡志明市拍下的黄昏：邮局、剧院、屋顶和集市里的光。',
      'photo.back': '回到首页',
      'archive.title': '文章归档',
      'archive.tag': '标签',
      'archive.category': '分类'
    },
    en: {
      'brand.tagline': 'engineer / photographer',
      'nav.home': 'Home',
      'nav.writing': 'Writing',
      'nav.photography': 'Photos',
      'nav.resume': 'Resume',
      'home.name': 'Xuntian Rao',
      'home.status': 'Building software, making photographs.',
      'home.lede': 'I work on production backend services, platform engineering, and engineering efficiency, and previously on search and recommendation. I also photograph streets, morning and evening light, natural light, and moments that rarely repeat.',
      'home.resume': 'Resume',
      'home.photos': 'Photography',
      'home.notes': 'Writing',
      'home.stats.microsoft': 'Microsoft since',
      'home.stats.posts': 'posts',
      'home.stats.frames': 'selected frames',
      'home.about.title': 'A workbench for engineering and photography',
      'home.about.body': 'This site is not a resume wrapper. It is a longer-lived index for code, systems, writing, cities, and images. Technical pages stay dense; photography pages leave more room to breathe.',
      'home.metric.backend': 'Backend services, platform capabilities, data flows, and quality validation.',
      'home.metric.camera': 'Street scenes, morning light, and natural light as records of ordinary days.',
      'home.writing.title': 'Notes still worth reopening',
      'home.note.one': 'Resources, scheduling, and communication in operating systems.',
      'home.note.two': 'From OSI to TCP/IP, connecting the fundamentals.',
      'home.note.three': 'A life note across Beijing, Wuhan, and Shanghai.',
      'home.photo.title': 'Low-saturation mornings',
      'home.photo.body': 'Photos are another kind of commit log, recording how light passed through a day instead of how code changed.',
      'home.resume.link': 'View online resume',
      'resume.title': 'Online Resume',
      'resume.role': 'Software Engineer · Backend Services / Platform Engineering',
      'resume.summary': 'Software engineer based in Shanghai with a master\'s degree in Computer Technology. Since 2021, work at Microsoft has covered compute infrastructure for Microsoft Purview Integration Runtime and backend services for Outlook Copilot, after an internship on video recommendation and search. The focus is on turning complex requirements into deliverable, maintainable, and verifiable engineering work.',
      'resume.location': 'Shanghai / Wuhan, China',
      'resume.profile.title': 'Profile',
      'resume.profile.one.title': 'Service Engineering',
      'resume.profile.one.body': 'Build backend services for real product scenarios, including mail and attachment handling for Outlook Copilot and earlier platform services, with attention to APIs, data flows, error handling, release validation, and long-term maintenance.',
      'resume.profile.two.title': 'Platform Engineering',
      'resume.profile.two.body': 'Worked on Microsoft Purview Integration Runtime, including job routing, region redirection, cross-cloud support, and Kubernetes cluster upgrades, and built monitoring, regression detection, and quality tools into regular delivery.',
      'resume.profile.three.title': 'Recommendation and Search',
      'resume.profile.three.body': 'Developed experience in retrieval, ranking, model serving, and data processing during an internship on video recommendation and search at OPPO.',
      'resume.experience.title': 'Experience',
      'resume.present': 'Present',
      'resume.microsoft.ols.title': 'Microsoft · Outlook Copilot Service',
      'resume.microsoft.ols.role': 'Software Engineer · Outlook Copilot Service · Shanghai',
      'resume.microsoft.ols.one': 'Worked on backend services for Outlook Copilot, focusing on fetching mail and attachments, handling long content, and supporting summary and question answering for message and calendar item attachments.',
      'resume.microsoft.ols.two': 'Shipped token-based truncation for long emails and attachments to production, reducing the attachment truncation rate from about 13% to about 5.6%, and the email truncation rate in explicit query scenarios from 1.5% to near zero.',
      'resume.microsoft.ols.three': 'Became the team contact for sensitivity-label and DLP-related mail and attachment fetch behavior, directly handling 5 related incidents and reviewing 4 more, identifying 5 issues and driving 3 of them to resolution through fixes or cross-team communication.',
      'resume.microsoft.ir.title': 'Microsoft · Purview Integration Runtime',
      'resume.microsoft.ir.role': 'Software Engineer · Microsoft Purview Compute Infra, Integration Runtime · Shanghai',
      'resume.microsoft.ir.one': 'Worked on compute infrastructure and workload services for Microsoft Purview Integration Runtime, including job routing, region redirection, and cross-cloud support from Azure to AWS.',
      'resume.microsoft.ir.two': 'Built tooling and processes for AKS / EKS upgrades, including upgrade tools, recurring upgrade plans, deprecated Kubernetes API checks, and support for automated upgrades of owned clusters.',
      'resume.microsoft.ir.three': 'Fixed re-pickup issues caused by transient heartbeat or keep-alive failures, improving the exact-once success rate for tasks longer than one day from 94.44% to 99.18%, and added regression detection and alerts.',
      'resume.microsoft.ir.four': 'Integrated code coverage and static analysis into the development workflow, reducing critical or blocker issues in the Compute_Infra repository from more than 600 to fewer than 120, and raising coverage above 60%.',
      'resume.oppo.team': 'Algorithm Technology Team',
      'resume.oppo.role': 'Backend Engineer Intern',
      'resume.oppo.one': 'Developed and maintained backend components for video recommendation and search systems, covering retrieval, ranking, serialization, and deserialization flows.',
      'resume.oppo.two': 'Packaged TensorFlow runtime dependencies from an offline model environment into a dynamic library to support online model invocation.',
      'resume.oppo.three': 'Built user request data with protobuf and ran stress tests to help validate model service behavior and request processing flows.',
      'resume.education.title': 'Education',
      'resume.edu.hust': 'Huazhong University of Science and Technology',
      'resume.edu.hust.meta': 'Computer Technology · Master',
      'resume.edu.ynufe': 'Yunnan University of Finance and Economics',
      'resume.edu.ynufe.meta': 'Internet of Things Engineering · Bachelor',
      'resume.skills.title': 'Skills',
      'photo.title': 'Morning light, streets, and evenings elsewhere.',
      'photo.subject': 'Streets, dawn and dusk, passing tree shadows, and quiet city corners.',
      'photo.rhythm': 'Less staging, more observation. Photos work as a life index outside the technical notes.',
      'photo.current': 'This set was made in Ho Chi Minh City in October 2025: evening light in a post office, a theatre, a rooftop, and a market.',
      'photo.back': 'Back home',
      'archive.title': 'Writing Archive',
      'archive.tag': 'Tag',
      'archive.category': 'Category'
    }
  };

  function readLanguage() {
    try {
      var saved = window.localStorage.getItem('site-language');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (error) {}
    return 'zh';
  }

  function applyLanguage(lang) {
    var dict = copy[lang] || copy.zh;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function(node) {
      var key = node.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        node.textContent = dict[key];
      }
    });

    try {
      window.localStorage.setItem('site-language', lang);
    } catch (error) {}
  }

  function initLanguage() {
    var lang = readLanguage();
    applyLanguage(lang);

    Array.prototype.forEach.call(document.querySelectorAll('[data-lang-toggle]'), function(button) {
      button.addEventListener('click', function() {
        var current = document.documentElement.getAttribute('data-lang') || 'zh';
        applyLanguage(current === 'zh' ? 'en' : 'zh');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguage);
  } else {
    initLanguage();
  }
})();
