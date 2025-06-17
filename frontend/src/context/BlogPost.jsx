import React from 'react';
import { useParams } from 'react-router-dom';

// Données statiques de blog
const blogData = [
    {
        id: 1,
        title: "Hygiène & Désinfection : 5 Produits Incontournables Pour Une Désinfection Réussie",
        slug: "Hygiène & Désinfection",
        content: `
<p class="intro">L'hygiène et la désinfection jouent un rôle essentiel dans la prévention des infections dans les établissements de santé. Pour garantir un environnement stérile et sécuritaire, 
il est crucial de disposer des bons produits de désinfection dans votre cabinet médical. Que ce soit pour les surfaces, les équipements ou pour les mains, certains produits sont incontournables pour une désinfection réussie.
 Cet article présente les 5 produits essentiels pour assurer une désinfection efficace de votre cabinet médical et garantir ainsi la sécurité de vos patients et de votre personnel médical.</p>
            
            <h3>1. Spray Désinfectant Multi-Surfaces</h3>
            <p>Les sprays désinfectants sont des produits polyvalents, idéaux pour nettoyer et désinfecter les surfaces fréquemment touchées dans un cabinet médical,
             comme les bureaux, les poignées de porte et les équipements médicaux. Ces sprays sont efficaces contre une grande variété de virus, bactéries et champignons. Ils permettent de nettoyer rapidement tout en désinfectant,
              ce qui les rend indispensables dans tout environnement médical. Un spray de qualité doit être capable de tuer 99,9 % des germes et de sécher rapidement sans laisser de résidus.</p>
            
            <h3>2. Gel Désinfectant Pour Les Mains</h3>
            <p>Le gel désinfectant est un produit clé pour l'hygiène des mains. Il est utilisé par les professionnels de santé entre les consultations, 
            afin de garantir qu'aucune contamination croisée ne se produise. Facile à utiliser, il ne nécessite ni eau ni serviettes, ce qui en fait un produit pratique et rapide. Un gel désinfectant efficace doit contenir au moins 60 % d'alcool pour éliminer les germes efficacement.</p>
            
            <h3>3. Lingettes Désinfectantes</h3>
            <p>Les lingettes désinfectantes sont parfaites pour une utilisation rapide et efficace sur les surfaces, les équipements et même les instruments médicaux entre les consultations. Elles sont pratiques pour une désinfection ciblée,
             surtout lorsque vous devez désinfecter rapidement des espaces réduits ou des objets qui ne peuvent pas être immergés dans une solution. Ces lingettes sont également idéales pour nettoyer les téléphones, les claviers et autres surfaces fréquemment touchées.
             Elles doivent être assez robustes pour ne pas se déchirer pendant l'utilisation, et être imprégnées de solutions capables de tuer un large spectre de microbes.</p>

             <h3>4. Désinfectant pour Instruments Médicaux</h3>
             <p>Les instruments médicaux, qu'ils soient utilisés pour des procédures invasives ou non, doivent être
             soigneusement désinfectés après chaque utilisation pour prévenir toute contamination. Un bon désinfectant
             pour instruments doit être efficace contre les virus, bactéries, et champignons, tout en étant non corrosifpour les instruments délicats.
             Certains désinfectants sont aussi adaptés pour stériliser les instruments plus sensibles à la chaleur, comme
             les thermomètres ou les dispositifs électroniques utilisés en milieu médical.
             </p>
             
             <h3>5. Masques et Gants Jetables</h3>
             <p>Bien que les masques et gants ne soient pas des produits de désinfection à proprement parler, ils font partie
             intégrante de l’hygiène et de la prévention des infections. Les masques jetables, en particulier les masques
             chirurgicaux ou FFP2, sont essentiels pour protéger les professionnels de santé et les patients contre la
             transmission de maladies respiratoires. Les gants jetables, quant à eux, sont utilisés pour éviter tout contact
             direct avec des fluides corporels ou des surfaces potentiellement contaminées.
             Les masques et gants doivent être jetés après chaque utilisation pour éviter toute propagation de germes.</p>
             
             <h3>Conclusion :</h3>
             <p>Pour garantir une désinfection efficace dans votre cabinet médical, il est essentiel de disposer des bons produits.
             Le spray désinfectant, le gel pour les mains, les lingettes désinfectantes, le désinfectant pour instruments et les équipements de protection 
             comme les gants et masques font partie des éléments indispensables à intégrer dans votre routine quotidienne.
             En choisissant des produits de qualité, vous contribuerez à maintenir un environnement sain et sécurisé pour vos patients et votre personnel.
             Maintenant que vous connaissez les 5 produits incontournables pour une désinfection réussie, il est temps de vous équiper 
             et de prendre les mesures nécessaires pour garantir la sécurité dans votre environnement de travail.
             </p>`,
        excerpt: "Pour garantir un environnement stérile, découvrez les indispensables à avoir dans votre cabinet médical. Spray, gel, lingettes.....",
        image: "/Hygiène & Désinfection.jpg",
    },
    {
        id: 2,
        title: "AMÉNAGEMENT : Comment Optimiser L’Espace De Votre Cabinet",
        slug: "AMÉNAGEMENT",
        content: `
            <p class="intro">Un cabinet médical bien aménagé ne se limite pas à une simple question de décoration. Un aménagement efficace permet d'optimiser les espaces, d'améliorer le confort du patient et d'augmenter l'efficacité du personnel médical. Que vous soyez en train de concevoir un nouveau cabinet ou de réorganiser l'existant, cet article vous guide sur les meilleures pratiques pour optimiser l'espace de votre cabinet médical.</p>
            
            <h3>1. Organiser L’Espace d’Accueil</h3>
            <p>L'espace d'accueil est la première impression que les patients ont de votre cabinet. Il doit être fonctionnel et accueillant. Assurez-vous que les meubles sont disposés de manière à créer un flux naturel pour les patients. Un bureau pour l'accueil doit être facilement accessible, mais suffisamment éloigné des zones où les patients attendent, pour garantir une confidentialité. Utilisez des étagères ou des armoires pour garder l'espace propre et organisé.</p>
            
            <h3>2. Optimiser Les Salles De Consultation</h3>
            <p>Les salles de consultation doivent être aménagées de manière à maximiser l'efficacité du travail. Choisissez des meubles multifonctionnels, comme des tables de consultation avec des tiroirs pour le stockage des instruments. Organisez les outils médicaux à portée de main mais dans des espaces fermés pour éviter les distractions visuelles. Gardez également l'espace de consultation dégagé pour faciliter les mouvements et permettre un accès facile aux patients.</p>
            
            <h3>3. Maximiser Le Stockage Des Fournitures Médicales</h3>
            <p>Un bon stockage est essentiel pour un cabinet médical. Utilisez des étagères murales ou des meubles sur mesure pour optimiser l’espace sans encombrer la pièce. Les armoires à tiroirs ou les paniers étiquetés permettent de ranger les fournitures médicales tout en les gardant organisées et accessibles. Pour les cabinets de plus grande taille, des systèmes de stockage mobiles peuvent être une excellente option pour déplacer les fournitures lorsque nécessaire.</p>
            
            <h3>4. Créer Des Zones Séparées</h3>
            <p>Dans un cabinet médical, il est crucial de séparer les zones de consultation, d'attente et de soins. Vous pouvez utiliser des cloisons ou des rideaux pour créer des zones distinctes sans occuper trop d'espace. Les zones d'attente doivent être confortables, avec des sièges suffisants pour les patients, et disposées de manière à limiter le bruit et le stress.</p>
            
            <h3>5. Optimiser L'Éclairage</h3>
            <p>L'éclairage joue un rôle clé dans l'aménagement d'un cabinet médical. Un bon éclairage permet non seulement de créer une ambiance apaisante pour les patients, mais aussi de faciliter les examens médicaux. Optez pour des sources lumineuses ajustables, comme des lampes LED à intensité variable, pour éclairer à la fois les zones de travail et les espaces d'attente.</p>
            
            <h3>Conclusion</h3>
            <p>Un aménagement optimal de votre cabinet médical contribue à améliorer l'efficacité du personnel, la satisfaction des patients et la gestion des espaces. En suivant ces conseils d'aménagement, vous pourrez créer un environnement plus fonctionnel, agréable et sécurisé. N'oubliez pas que l'objectif est d'assurer une circulation fluide, de maximiser le confort et d'améliorer la productivité du personnel tout en optimisant l'espace disponible.</p>
        `,
        excerpt: "Un aperçu de l'article...",
        image: "/AMÉNAGEMENT2.jpg",
    },
    {
        id: 3,
        title: "L’ASTUCE DU JOUR : Pourquoi Il Faut Toujours Avoir Du Matériel De Secours",
        slug: "L’ASTUCE DU JOUR",
        content: `
            <p class="intro">L'importance du matériel de secours dans un cabinet médical ne peut être sous-estimée. Que ce soit pour traiter des blessures mineures, des situations d'urgence ou pour avoir des équipements prêts à l'emploi, il est essentiel d'être bien préparé. Cet article vous explique pourquoi avoir un kit de secours bien fourni peut sauver des vies et pourquoi chaque cabinet médical devrait être équipé du nécessaire pour faire face à une situation imprévue.</p>
            
            <h3>1. Pourquoi Le Matériel De Secours Est Indispensable</h3>
            <p>Le matériel de secours est essentiel pour répondre rapidement à une urgence médicale. Que vous soyez confronté à une coupure, une brûlure ou même un malaise, avoir des produits de secours à portée de main peut faire toute la différence. Un kit de secours complet comprend des pansements, des antiseptiques, des bandages et des compresses, qui sont essentiels pour traiter les blessures avant que les secours professionnels n'arrivent.</p>
            
            <h3>2. Les Situations Où Le Matériel De Secours Est Crucial</h3>
            <p>Dans un cabinet médical, vous êtes souvent confronté à des situations où des soins immédiats sont nécessaires. Par exemple, lors d'un examen, un patient pourrait se blesser accidentellement. Avoir des outils de secours à portée de main permet de traiter immédiatement la blessure et de prévenir les infections. De plus, dans certains cas, un matériel de secours bien fourni peut également être utilisé pour administrer des premiers secours avant l'arrivée des services d'urgence.</p>
            
            <h3>3. Quels Produits Inclure Dans Votre Kit De Secours ?</h3>
            <p>Un kit de secours pour un cabinet médical doit contenir plusieurs éléments de base pour pouvoir traiter diverses situations d'urgence. Voici les éléments essentiels à inclure dans votre kit :</p>
            <ul>
                <li>Des pansements et bandages stériles pour les coupures et éraflures.</li>
                <li>De l'alcool ou un antiseptique pour désinfecter les plaies.</li>
                <li>Des compresses et des bandes pour arrêter les saignements.</li>
                <li>Des gants jetables pour éviter tout contact direct avec le sang ou d'autres fluides corporels.</li>
                <li>Un thermomètre pour surveiller la température du patient en cas de fièvre.</li>
                <li>Un défibrillateur externe automatisé (DEA) en cas d'arrêt cardiaque.</li>
            </ul>
            
            <h3>4. Comment Organiser Votre Kit De Secours</h3>
            <p>Il ne suffit pas d'avoir un kit de secours, il faut également qu'il soit bien organisé pour y accéder rapidement en cas d'urgence. Utilisez une boîte ou un sac transparent pour garder tous les éléments bien visibles et faciles à trouver. De plus, assurez-vous que le matériel est régulièrement vérifié pour s'assurer qu'il n'est pas périmé et que tout est en bon état de fonctionnement.</p>
            
            <h3>5. Les Avantages D'un Kit De Secours Bien Approvisionné</h3>
            <p>Un kit de secours bien fourni présente plusieurs avantages. D'une part, il garantit que vous pouvez répondre à une urgence immédiate sans perdre de temps à chercher le matériel nécessaire. D'autre part, il permet de rassurer vos patients en montrant que vous êtes bien préparé à faire face à toute situation.</p>
            
            <h3>Conclusion</h3>
            <p>En conclusion, avoir un matériel de secours dans votre cabinet médical est une mesure préventive essentielle pour gérer les situations d'urgence. Un kit de secours bien équipé peut non seulement sauver des vies, mais aussi offrir une prise en charge rapide et efficace des blessures mineures. Ne sous-estimez jamais l'importance de ces produits, car ils sont indispensables pour garantir la sécurité et le bien-être de vos patients.</p>
        `,
        excerpt: "Un aperçu de l'article...",
        image: "/ASTUCE DU JOUR2.jpg",
    }
];

const BlogPost = () => {
    const { slug } = useParams();
    const post = blogData.find((post) => post.slug === slug);

    if (!post) {
        return <div>Article non trouvé</div>;
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">
            <h1 className="text-4xl font-bold text-gray-800">{post.title}</h1>
            <img src={post.image} alt={post.title} className="w-full h-96 object-cover mt-6"/>
            <div className="mt-6 text-gray-700" dangerouslySetInnerHTML={{__html: post.content}}></div>
        </div>
    );
};

export default BlogPost;
