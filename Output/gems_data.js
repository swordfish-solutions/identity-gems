const GEMS_DATA = [
    {
        "id":  1,
        "number":  1,
        "statement":  "A Warrior",
        "declaration":  "I am a Warrior",
        "stone":  "Obsidian",
        "image":  "A Warrior - Obsidian.png",
        "imagePath":  "assets/gems/gem-1.png",
        "verseCount":  51,
        "verses":  [
                       {
                           "reference":  "Deuteronomy 20:1-4",
                           "text":  "“When you go out to war against your enemies and see horses and chariots and an army larger than your own, you shall not be afraid of them, for the Lord your God is with you, who brought you up out of the land of Egypt. 2 And when you draw near to the battle, the priest shall come forward and speak to the people 3 and shall say to them, ‘Hear, O Israel, today you are drawing near for battle against your enemies: let not your heart faint. Do not fear or panic or be in dread of them, 4 for the Lord your God is he who goes with you to fight for you against your enemies, to give you the victory.’"
                       },
                       {
                           "reference":  "2 Chronicles 20:15",
                           "text":  "And he said, “Listen, all Judah and inhabitants of Jerusalem and King Jehoshaphat: Thus says the Lord to you, ‘Do not be afraid and do not be dismayed at this great horde, for the battle is not yours but God\u0027s."
                       },
                       {
                           "reference":  "Psalm 91",
                           "text":  "He who dwells in the shelter of the Most High will abide in the shadow of the Almighty.\n2 I will say to the Lord, “My refuge and my fortress, my God, in whom I trust.”\n3 For he will deliver you from the snare of the fowler and from the deadly pestilence.\n4 He will cover you with his pinions, and under his wings you will find refuge;\nhis faithfulness is a shield and buckler.\n5 You will not fear the terror of the night, nor the arrow that flies by day,\n6 nor the pestilence that stalks in darkness, nor the destruction that wastes at noonday.\n7 A thousand may fall at your side, ten thousand at your right hand, but it will not come near you.\n8 You will only look with your eyes and see the recompense of the wicked.\n9 Because you have made the Lord your dwelling place—the Most High, who is my refuge —\n10 no evil shall be allowed to befall you, no plague come near your tent.\n11 For he will command his angels concerning you to guard you in all your ways.\n12 On their hands they will bear you up, lest you strike your foot against a stone.\n13 You will tread on the lion and the adder; the young lion and the serpent you will trample underfoot.\n14 “Because he holds fast to me in love, I will deliver him; I will protect him, because he knows my name.\n15 When he calls to me, I will answer him; I will be with him in trouble; I will rescue him and honor him.\n16 With long life I will satisfy him and show him my salvation.”"
                       },
                       {
                           "reference":  "Psalm 144:1-2",
                           "text":  "Blessed be the Lord, my rock, who trains my hands for war, and my fingers for battle;\n2 he is my steadfast love and my fortress, my stronghold and my deliverer,\nmy shield and he in whom I take refuge, who subdues peoples under me."
                       },
                       {
                           "reference":  "Isaiah 54:16-17",
                           "text":  "Behold, I have created the smith who blows the fire of coals and produces a weapon for its purpose. I have also created the ravager to destroy; 17 no weapon that is fashioned against you shall succeed, and you shall refute every tongue that rises against you in judgment. This is the heritage of the servants of the Lord and their vindication from me, declares the Lord.”"
                       },
                       {
                           "reference":  "Matthew 18:18-20",
                           "text":  "Truly, I say to you, whatever you bind on earth shall be bound in heaven, and whatever you loose on earth shall be loosed in heaven. 19 Again I say to you, if two of you agree on earth about anything they ask, it will be done for them by my Father in heaven. 20 For where two or three are gathered in my name, there am I among them.”"
                       },
                       {
                           "reference":  "Luke 10:17-20",
                           "text":  "The seventy-two returned with joy, saying, “Lord, even the demons are subject to us in your name!” 18 And he said to them, “I saw Satan fall like lightning from heaven. 19 Behold, I have given you authority to tread on serpents and scorpions, and over all the power of the enemy, and nothing shall hurt you. 20 Nevertheless, do not rejoice in this, that the spirits are subject to you, but rejoice that your names are written in heaven.”"
                       },
                       {
                           "reference":  "2 Corinthians 10:3-6",
                           "text":  "For though we walk in the flesh, we are not waging war according to the flesh. For the weapons of our warfare are not of the flesh but have divine power to destroy strongholds. We destroy arguments and every lofty opinion raised against the knowledge of God, and take every thought captive to obey Christ, being ready to punish every disobedience, when your obedience is complete."
                       },
                       {
                           "reference":  "Ephesians 6:10-20",
                           "text":  "Finally, be strong in the Lord and in the strength of his might. 11 Put on the whole armor of God, that you may be able to stand against the schemes of the devil. 12 For we do not wrestle against flesh and blood, but against the rulers, against the authorities, against the cosmic powers over this present darkness, against the spiritual forces of evil in the heavenly places. 13 Therefore take up the whole armor of God, that you may be able to withstand in the evil day, and having done all, to stand firm. 14 Stand therefore, having fastened on the belt of truth, and having put on the breastplate of righteousness, 15 and, as shoes for your feet, having put on the readiness given by the gospel of peace. 16 In all circumstances take up the shield of faith, with which you can extinguish all the flaming darts of the evil one; 17 and take the helmet of salvation, and the sword of the Spirit, which is the word of God, 18 praying at all times in the Spirit, with all prayer and supplication. To that end, keep alert with all perseverance, making supplication for all the saints, 19 and also for me, that words may be given to me in opening my mouth boldly to proclaim the mystery of the gospel,20 for which I am an ambassador in chains, that I may declare it boldly, as I ought to speak."
                       },
                       {
                           "reference":  "Proverbs 30:5",
                           "text":  "Every word of God proves true; he is a shield to those who take refuge in him.",
                           "section":  "Belt of Truth"
                       },
                       {
                           "reference":  "John 14:6",
                           "text":  "Jesus said to him, “I am the way, and the truth, and the life. No one comes to the Father except through me. 7 If you had known me, you would have known my Father also. From now on you do know him and have seen him.”"
                       },
                       {
                           "reference":  "John 18:37",
                           "text":  "Then Pilate said to him, “So you are a king?” Jesus answered, “You say that I am a king. For this purpose I was born and for this purpose I have come into the world—to bear witness to the truth. Everyone who is of the truth listens to my voice.”"
                       },
                       {
                           "reference":  "Romans 12:2",
                           "text":  "I appeal to you therefore, brothers, by the mercies of God, to present your bodies as a living sacrifice, holy and acceptable to God, which is your spiritual worship. 2 Do not be conformed to this world, but be transformed by the renewal of your mind, that by testing you may discern what is the will of God, what is good and acceptable and perfect."
                       },
                       {
                           "reference":  "Philippians 4:8-9",
                           "text":  "Finally, brothers, whatever is true, whatever is honorable, whatever is just, whatever is pure, whatever is lovely, whatever is commendable, if there is any excellence, if there is anything worthy of praise, think about these things. 9 What you have learned and received and heard and seen in me—practice these things, and the God of peace will be with you."
                       },
                       {
                           "reference":  "Romans 5:18-21",
                           "text":  "Therefore, as one trespass led to condemnation for all men, so one act of righteousness leads to justification and life for all men. 19 For as by the one man\u0027s disobedience the many were made sinners, so by the one man\u0027s obedience the many will be made righteous. 20 Now the law came in to increase the trespass, but where sin increased, grace abounded all the more, 21 so that, as sin reigned in death, grace also might reign through righteousness leading to eternal life through Jesus Christ our Lord.",
                           "section":  "Breastplate of Righteousness"
                       },
                       {
                           "reference":  "Romans 8:1-11",
                           "text":  "There is therefore now no condemnation for those who are in Christ Jesus. 2 For the law of the Spirit of life has set you free in Christ Jesus from the law of sin and death. 3 For God has done what the law, weakened by the flesh, could not do. By sending his own Son in the likeness of sinful flesh and for sin, he condemned sin in the flesh, 4 in order that the righteous requirement of the law might be fulfilled in us, who walk not according to the flesh but according to the Spirit. 5 For those who live according to the flesh set their minds on the things of the flesh, but those who live according to the Spirit set their minds on the things of the Spirit.6 For to set the mind on the flesh is death, but to set the mind on the Spirit is life and peace. 7 For the mind that is set on the flesh is hostile to God, for it does not submit to God\u0027s law; indeed, it cannot. 8 Those, who are in the flesh, cannot please God.9 You, however, are not in the flesh but in the Spirit, if in fact the Spirit of God dwells in you. Anyone who does not have the Spirit of Christ does not belong to him. 10 But if Christ is in you, although the body is dead because of sin, the Spirit is life because of righteousness. 11 If the Spirit of him who raised Jesus from the dead dwells in you, he who raised Christ Jesus from the dead will also give life to your mortal bodies through his Spirit who dwells in you."
                       },
                       {
                           "reference":  "1 Peter 3:18",
                           "text":  "For Christ also suffered once for sins, the righteous for the unrighteous, that he might bring us to God, being put to death in the flesh but made alive in the spirit."
                       },
                       {
                           "reference":  "1 Corinthians 1:30",
                           "text":  "And because of him you are in Christ Jesus, who became to us wisdom from God, righteousness and sanctification and redemption, 31 so that, as it is written, “Let the one who boasts, boast in the Lord.”"
                       },
                       {
                           "reference":  "2 Corinthians 5:21",
                           "text":  "For our sake he made him to be sin who knew no sin, so that in him we might become the righteousness of God."
                       },
                       {
                           "reference":  "Philippians 3:8-11",
                           "text":  "Indeed, I count everything as loss because of the surpassing worth of knowing Christ Jesus my Lord. For his sake I have suffered the loss of all things and count them as rubbish, in order that I may gain Christ 9 and be found in him, not having a righteousness of my own that comes from the law, but that which comes through faith in Christ, the righteousness from God that depends on faith— 10 that I may know him and the power of his resurrection, and may share his sufferings, becoming like him in his death,11 that by any means possible I may attain the resurrection from the dead."
                       },
                       {
                           "reference":  "Romans 10:15",
                           "text":  "And how are they to preach unless they are sent? As it is written, “How beautiful are the feet of those who preach the good news!” 16 But they have not all obeyed the gospel. For Isaiah says, “Lord, who has believed what he has heard from us?” 17 So faith comes from hearing, and hearing through the word of Christ.",
                           "section":  "Shoes of the Gospel of Peace"
                       },
                       {
                           "reference":  "1 Corinthians 15:3-4",
                           "text":  "For I delivered to you as of first importance what I also received: that Christ died for our sins in accordance with the Scriptures, 4 that he was buried, that he was raised on the third day in accordance with the Scriptures,"
                       },
                       {
                           "reference":  "Romans 1:16-17",
                           "text":  "For I am not ashamed of the gospel, for it is the power of God for salvation to everyone who believes, to the Jew first and also to the Greek.17 For in it the righteousness of God is revealed from faith for faith, as it is written, “The righteous shall live by faith.”"
                       },
                       {
                           "reference":  "Romans 6:22-23",
                           "text":  "But now that you have been set free from sin and have become slaves of God, the fruit you get leads to sanctification and its end, eternal life. 23 For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "1 Peter 1:13",
                           "text":  "Therefore, preparing your minds for action, and being sober-minded, set your hope fully on the grace that will be brought to you at the revelation of Jesus Christ."
                       },
                       {
                           "reference":  "Ephesians 1:7-14",
                           "text":  "In him we have redemption through his blood, the forgiveness of our trespasses, according to the riches of his grace, 8 which he lavished upon us, in all wisdom and insight 9 making known to us the mystery of his will, according to his purpose, which he set forth in Christ 10 as a plan for the fullness of time, to unite all things in Christ, things in heaven and things on earth in him. 11 In him we have obtained an inheritance, having been predestined according to the purpose of him who works all things according to the counsel of his will, 12 so that we who were the first to hope in Christ might be to the praise of his glory. 13 In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit, 14 who is the guarantee of our inheritance until we acquire possession of it, to the praise of his glory."
                       },
                       {
                           "reference":  "Proverbs 30:5",
                           "text":  "Every word of God proves true; he is a shield to those who take refuge in him.",
                           "section":  "Shield of Faith"
                       },
                       {
                           "reference":  "2 Samuel 22:31",
                           "text":  "This God—his way is perfect; the word of the Lord proves true; he is a shield for all those who take refuge in him."
                       },
                       {
                           "reference":  "1 Peter 1:8-9",
                           "text":  "Though you have not seen him, you love him. Though you do not now see him, you believe in him and rejoice with joy that is inexpressible and filled with glory, 9 obtaining the outcome of your faith, the salvation of your souls."
                       },
                       {
                           "reference":  "Hebrews 11:1",
                           "text":  "Now faith is the assurance of things hoped for, the conviction of things not seen."
                       },
                       {
                           "reference":  "Romans 12:2",
                           "text":  "Every word of God proves true; he is a shield to those who take refuge in him."
                       },
                       {
                           "reference":  "Hebrews 11:6",
                           "text":  "And without faith it is impossible to please him, for whoever would draw near to God must believe that he exists and that he rewards those who seek him."
                       },
                       {
                           "reference":  "Hebrews 11:13-16",
                           "text":  "These all died in faith, not having received the things promised, but having seen them and greeted them from afar, and having acknowledged that they were strangers and exiles on the earth. 14 For people who speak thus make it clear that they are seeking a homeland. 15 If they had been thinking of that land from which they had gone out, they would have had opportunity to return. 16 But as it is, they desire a better country, that is, a heavenly one. Therefore, God is not ashamed to be called their God, for he has prepared for them a city."
                       },
                       {
                           "reference":  "Ephesians 2:8-10",
                           "text":  "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God."
                       },
                       {
                           "reference":  "1 John 5:4-5",
                           "text":  "For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world—our faith. 5 Who is it that overcomes the world except the one who believes that Jesus is the Son of God?"
                       },
                       {
                           "reference":  "Mark 11:23-25",
                           "text":  "Truly, I say to you, whoever says to this mountain, ‘Be taken up and thrown into the sea,’ and does not doubt in his heart, but believes that what he says will come to pass, it will be done for him. 24 Therefore I tell you, whatever you ask in prayer, believe that you have received it, and it will be yours."
                       },
                       {
                           "reference":  "Romans 1:16-17",
                           "text":  "For I am not ashamed of the gospel, for it is the power of God for salvation to everyone who believes, to the Jew first and also to the Greek.17 For in it the righteousness of God is revealed from faith for faith, as it is written, “The righteous shall live by faith.”",
                           "section":  "Helmet of Salvation"
                       },
                       {
                           "reference":  "1 Thessalonians 5:9-10",
                           "text":  "But since we belong to the day, let us be sober, having put on the breastplate of faith and love, and for a helmet the hope of salvation. 9 For God has not destined us for wrath, but to obtain salvation through our Lord Jesus Christ, 10 who died for us so that whether we are awake or asleep we might live with him. 11 Therefore encourage one another and build one another up, just as you are doing."
                       },
                       {
                           "reference":  "Ephesians 1:13-14",
                           "text":  "In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit, 14 who is the guarantee of our inheritance until we acquire possession of it, to the praise of his glory."
                       },
                       {
                           "reference":  "John 3:16-18",
                           "text":  "“For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life. 17 For God did not send his Son into the world to condemn the world, but in order that the world might be saved through him."
                       },
                       {
                           "reference":  "Titus 2:11-14",
                           "text":  "For the grace of God has appeared, bringing salvation for all people,12 training us to renounce ungodliness and worldly passions, and to live self-controlled, upright, and godly lives in the present age, 13 waiting for our blessed hope, the appearing of the glory of our great God and Savior Jesus Christ, 14 who gave himself for us to redeem us from all lawlessness and to purify for himself a people for his own possession who are zealous for good works."
                       },
                       {
                           "reference":  "Hebrews 4:12-13",
                           "text":  "For the word of God is living and active, sharper than any two-edged sword, piercing to the division of soul and of spirit, of joints and of marrow, and discerning the thoughts and intentions of the heart. 13 And no creature is hidden from his sight, but all are naked and exposed to the eyes of him to whom we must give account.",
                           "section":  "Sword of the Spirit"
                       },
                       {
                           "reference":  "2 Timothy 3:16-17",
                           "text":  "All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness,17 that the man of God may be complete, equipped for every good work."
                       },
                       {
                           "reference":  "Luke 4:1-13",
                           "text":  "And Jesus, full of the Holy Spirit, returned from the Jordan and was led by the Spirit in the wilderness 2 for forty days, being tempted by the devil. And he ate nothing during those days. And when they were ended, he was hungry. 3 The devil said to him, “If you are the Son of God, command this stone to become bread.” 4 And Jesus answered him, “It is written, ‘Man shall not live by bread alone.’” 5 And the devil took him up and showed him all the kingdoms of the world in a moment of time, 6 and said to him, “To you I will give all this authority and their glory, for it has been delivered to me, and I give it to whom I will. 7 If you, then, will worship me, it will all be yours.” 8 And Jesus answered him, “It is written,\n“‘You shall worship the Lord your God, and him only shall you serve.’”\n9 And he took him to Jerusalem and set him on the pinnacle of the temple and said to him, “If you are the Son of God, throw yourself down from here,10 for it is written,\n“‘He will command his angels concerning you, to guard you,’ 11 and “‘On their hands they will bear you up, lest you strike your foot against a stone.’”\n12 And Jesus answered him, “It is said, ‘You shall not put the Lord your God to the test.’” 13 And when the devil had ended every temptation, he departed from him until an opportune time."
                       },
                       {
                           "reference":  "John 14:26",
                           "text":  "But the Helper, the Holy Spirit, whom the Father will send in my name, he will teach you all things and bring to your remembrance all that I have said to you."
                       },
                       {
                           "reference":  "Luke 12:11-12",
                           "text":  "And when they bring you before the synagogues and the rulers and the authorities, do not be anxious about how you should defend yourself or what you should say, 12 for the Holy Spirit will teach you in that very hour what you ought to say.”"
                       },
                       {
                           "reference":  "Philippians 4:8-9",
                           "text":  "Finally, brothers, whatever is true, whatever is honorable, whatever is just, whatever is pure, whatever is lovely, whatever is commendable, if there is any excellence, if there is anything worthy of praise, think about these things. 9 What you have learned and received and heard and seen in me—practice these things, and the God of peace will be with you."
                       },
                       {
                           "reference":  "Colossians 2:6-15",
                           "text":  "Therefore, as you received Christ Jesus the Lord, so walk in him, 7 rooted and built up in him and established in the faith, just as you were taught, abounding in thanksgiving. 8 See to it that no one takes you captive by philosophy and empty deceit, according to human tradition, according to the elemental spirits of the world, and not according to Christ. 9 For in him the whole fullness of deity dwells bodily, 10 and you have been filled in him, who is the head of all rule and authority. 11 In him also you were circumcised with a circumcision made without hands, by putting off the body of the flesh, by the circumcision of Christ, 12 having been buried with him in baptism, in which you were also raised with him through faith in the powerful working of God, who raised him from the dead. 13 And you, who were dead in your trespasses and the uncircumcision of your flesh, God made alive together with him, having forgiven us all our trespasses, 14 by canceling the record of debt that stood against us with its legal demands. This he set aside, nailing it to the cross.15 He disarmed the rulers and authorities and put them to open shame, by triumphing over them in him."
                       },
                       {
                           "reference":  "James 4:7-10",
                           "text":  "Submit yourselves therefore to God. Resist the devil, and he will flee from you. 8 Draw near to God, and he will draw near to you. Cleanse your hands, you sinners, and purify your hearts, you double minded. 9 Be wretched and mourn and weep. Let your laughter be turned to mourning and your joy to gloom. 10 Humble yourselves before the Lord, and he will exalt you."
                       },
                       {
                           "reference":  "1 Peter 1:13",
                           "text":  "Therefore, preparing your minds for action, and being sober-minded, set your hope fully on the grace that will be brought to you at the revelation of Jesus Christ."
                       },
                       {
                           "reference":  "1 John 5:4-5",
                           "text":  "For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world—our faith. 5 Who is it that overcomes the world except the one who believes that Jesus is the Son of God?"
                       }
                   ]
    },
    {
        "id":  2,
        "number":  2,
        "statement":  "Chosen, Called",
        "declaration":  "I am Chosen / Called",
        "stone":  "Citrine",
        "image":  "Chosen _ Called - Citrine .png",
        "imagePath":  "assets/gems/gem-2.png",
        "verseCount":  19,
        "verses":  [
                       {
                           "reference":  "Deuteronomy 7:6-8",
                           "text":  "“For you are a people holy to the Lord your God. The Lord your God has chosen you to be a people for his treasured possession, out of all the peoples who are on the face of the earth. It was not because you were more in number than any other people that the Lord set his love on you and chose you, for you were the fewest of all peoples, but it is because the Lord loves you and is keeping the oath that he swore to your fathers, that the Lord has brought you out with a mighty hand and redeemed you from the house of slavery, from the hand of Pharaoh king of Egypt."
                       },
                       {
                           "reference":  "Deuteronomy 14:2",
                           "text":  "For you are a people holy to the Lord your God, and the Lord has chosen you to be a people for his treasured possession, out of all the peoples who are on the face of the earth."
                       },
                       {
                           "reference":  "Isaiah 43:1",
                           "text":  "But now thus says the Lord, he who created you, O Jacob, he who formed you, O Israel: “Fear not, for I have redeemed you; I have called you by name, you are mine…"
                       },
                       {
                           "reference":  "Isaiah 43:10",
                           "text":  "“You are my witnesses,” declares the Lord, “and my servant whom I have chosen, that you may know and believe me and understand that I am he. Before me no god was formed, nor shall there be any after me."
                       },
                       {
                           "reference":  "Jeremiah 1:5",
                           "text":  "“Before I formed you in the womb I knew you, and before you were born I consecrated you; I appointed you a prophet to the nations.”"
                       },
                       {
                           "reference":  "Matthew 22:14",
                           "text":  "For many are called, but few are chosen."
                       },
                       {
                           "reference":  "Luke 18:7",
                           "text":  "And will not God give justice to his elect, who cry to him day and night? Will he delay long over them?"
                       },
                       {
                           "reference":  "John 6:37-40",
                           "text":  "All those the Father gives me will come to me, and whoever comes to me I will never drive away. 38 For I have come down from heaven not to do my will but to do the will of him who sent me. 39 And this is the will of him who sent me, that I shall lose none of all those he has given me, but raise them up at the last day. 40 For my Father’s will is that everyone who looks to the Son and believes in him shall have eternal life, and I will raise them up at the last day."
                       },
                       {
                           "reference":  "John 15:16",
                           "text":  "You did not choose me, but I chose you and appointed you that you should go and bear fruit and that your fruit should abide, so that whatever you ask the Father in my name, he may give it to you."
                       },
                       {
                           "reference":  "Romans 8:28-30",
                           "text":  "And we know that for those who love God all things work together for good, for those who are called according to his purpose.29 For those whom he foreknew he also predestined to be conformed to the image of his Son, in order that he might be the firstborn among many brothers. 30 And those whom he predestined he also called, and those whom he called he also justified, and those whom he justified he also glorified."
                       },
                       {
                           "reference":  "Romans 11:29",
                           "text":  "For the gifts and the calling of God are irrevocable."
                       },
                       {
                           "reference":  "Ephesians 1:4-6",
                           "text":  "Even as he chose us in him before the foundation of the world, that we should be holy and blameless before him. In love 5 he predestined us for adoption to himself as sons through Jesus Christ, according to the purpose of his will, 6 to the praise of his glorious grace, with which he has blessed us in the Beloved."
                       },
                       {
                           "reference":  "Ephesians 2:10",
                           "text":  "For we are his workmanship, created in Christ Jesus for good works, which God prepared beforehand, that we should walk in them."
                       },
                       {
                           "reference":  "Colossians 3:5-14",
                           "text":  "Put to death, therefore, whatever belongs to your earthly nature: sexual immorality, impurity, lust, evil desires and greed, which is idolatry. 6 Because of these, the wrath of God is coming. 7 You used to walk in these ways, in the life you once lived. 8 But now you must also rid yourselves of all such things as these: anger, rage, malice, slander, and filthy language from your lips. 9 Do not lie to each other, since you have taken off your old self with its practices 10 and have put on the new self, which is being renewed in knowledge in the image of its Creator. 11 Here there is no Gentile or Jew, circumcised or uncircumcised, barbarian, Scythian, slave or free, but Christ is all, and is in all. 12 Therefore, as God’s chosen people, holy and dearly loved, clothe yourselves with compassion, kindness, humility, gentleness and patience.13 Bear with each other and forgive one another if any of you has a grievance against someone. Forgive as the Lord forgave you. 14 And over all these virtues put on love, which binds them all together in perfect unity."
                       },
                       {
                           "reference":  "1 Thessalonians 1:4-5",
                           "text":  "For we know, brothers loved by God, that he has chosen you, 5 because our gospel came to you not simply with words but also with power, with the Holy Spirit and deep conviction."
                       },
                       {
                           "reference":  "2 Timothy 1:8-9",
                           "text":  "Therefore do not be ashamed of the testimony about our Lord, nor of me his prisoner, but share in suffering for the gospel by the power of God, 9 who saved us and called us to a holy calling, not because of our works but because of his own purpose and grace, which he gave us in Christ Jesus before the ages began."
                       },
                       {
                           "reference":  "Titus 2:11-14",
                           "text":  "For the grace of God has appeared, bringing salvation for all people, 12 training us to renounce ungodliness and worldly passions, and to live self-controlled, upright, and godly lives in the present age, 13 waiting for our blessed hope, the appearing of the glory of our great God and Savior Jesus Christ, who gave himself for us to redeem us from all lawlessness and to purify for himself a people for his own possession who are zealous for good works."
                       },
                       {
                           "reference":  "1 Peter 1:1-2",
                           "text":  "To those who are elect exiles … 2 according to the foreknowledge of God the Father, in the sanctification of the Spirit, for obedience to Jesus Christ and for sprinkling with his blood: May grace and peace be multiplied to you."
                       },
                       {
                           "reference":  "1 Peter 2:9-12",
                           "text":  "But you are a chosen race, a royal priesthood, a holy nation, a people for his own possession, that you may proclaim the excellencies of him who called you out of darkness into his marvelous light. 10 Once you were not a people, but now you are God\u0027s people; once you had not received mercy, but now you have received mercy. Beloved, I urge you as sojourners and exiles to abstain from the passions of the flesh, which wage war against your soul. 12 Keep your conduct among the Gentiles honorable, so that when they speak against you as evildoers, they may see your good deeds and glorify God on the day of visitation."
                       }
                   ]
    },
    {
        "id":  3,
        "number":  3,
        "statement":  "Saved",
        "declaration":  "I am Saved",
        "stone":  "Sunstone",
        "image":  "Saved - Sunstone .png",
        "imagePath":  "assets/gems/gem-3.png",
        "verseCount":  20,
        "verses":  [
                       {
                           "reference":  "Exodus 14:10-14",
                           "text":  "When Pharaoh drew near, the people of Israel lifted up their eyes, and behold, the Egyptians were marching after them, and they feared greatly. And the people of Israel cried out to the Lord. 11 They said to Moses, “Is it because there are no graves in Egypt that you have taken us away to die in the wilderness? What have you done to us in bringing us out of Egypt? 12 Is not this what we said to you in Egypt: ‘Leave us alone that we may serve the Egyptians’? For it would have been better for us to serve the Egyptians than to die in the wilderness.” 13 And Moses said to the people, “Fear not, stand firm, and see the salvation of the Lord, which he will work for you today. For the Egyptians whom you see today, you shall never see again.14 The Lord will fight for you, and you have only to be silent.”"
                       },
                       {
                           "reference":  "Psalm 37:39-40",
                           "text":  "The salvation of the righteous is from the Lord; he is their stronghold in the time of trouble. The Lord helps them and delivers them; he delivers them from the wicked and saves them, because they take refuge in him."
                       },
                       {
                           "reference":  "Psalm 62:1-2",
                           "text":  "For God alone my soul waits in silence; from him comes my salvation. He alone is my rock and my salvation, my fortress; I shall not be greatly shaken."
                       },
                       {
                           "reference":  "Psalm 68:19-20",
                           "text":  "Blessed be the Lord, who daily bears us up; God is our salvation. 20 Our God is a God of salvation, and to God, the Lord, belong deliverances from death."
                       },
                       {
                           "reference":  "Mark 16:15-16",
                           "text":  "And he said to them, “Go into all the world and proclaim the gospel to the whole creation. 16 Whoever believes and is baptized will be saved, but whoever does not believe will be condemned."
                       },
                       {
                           "reference":  "Luke 19:10",
                           "text":  "For the Son of Man came to seek and to save the lost."
                       },
                       {
                           "reference":  "John 3:14-18",
                           "text":  "And as Moses lifted up the serpent in the wilderness, so must the Son of Man be lifted up, that whoever believes in him may have eternal life. “For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life. For God did not send his Son into the world to condemn the world, but in order that the world might be saved through him. Whoever believes in him is not condemned, but whoever does not believe is condemned already, because he has not believed in the name of the only Son of God."
                       },
                       {
                           "reference":  "John 10:7-18",
                           "text":  "So Jesus again said to them, “Truly, truly, I say to you, I am the door of the sheep. 8 All who came before me are thieves and robbers, but the sheep did not listen to them. 9 I am the door. If anyone enters by me, he will be saved and will go in and out and find pasture. 10 The thief comes only to steal and kill and destroy. I came that they may have life and have it abundantly. 11 I am the good shepherd. The good shepherd lays down his life for the sheep. 12 He who is a hired hand and not a shepherd, who does not own the sheep, sees the wolf coming and leaves the sheep and flees, and the wolf snatches them and scatters them. 13 He flees because he is a hired hand and cares nothing for the sheep. 14 I am the good shepherd. I know my own and my own know me, 15 just as the Father knows me and I know the Father; and I lay down my life for the sheep. 16 And I have other sheep that are not of this fold. I must bring them also, and they will listen to my voice. So there will be one flock, one shepherd. 17 For this reason the Father loves me, because I lay down my life that I may take it up again. 18 No one takes it from me, but I lay it down of my own accord. I have authority to lay it down, and I have authority to take it up again. This charge I have received from my Father.”"
                       },
                       {
                           "reference":  "Acts 2:21",
                           "text":  "And it shall come to pass that everyone who calls upon the name of the Lord shall be saved."
                       },
                       {
                           "reference":  "Acts 4:12",
                           "text":  "And there is salvation in no one else, for there is no other name under heaven given among men by which we must be saved."
                       },
                       {
                           "reference":  "Acts 13:47",
                           "text":  "For so the Lord has commanded us, saying, “‘I have made you a light for the Gentiles, that you may bring salvation to the ends of the earth.’”"
                       },
                       {
                           "reference":  "Romans 1:16",
                           "text":  "For I am not ashamed of the gospel, for it is the power of God for salvation to everyone who believes, to the Jew first and also to the Greek."
                       },
                       {
                           "reference":  "Romans 5:6-11",
                           "text":  "For while we were still weak, at the right time Christ died for the ungodly. 7 For one will scarcely die for a righteous person—though perhaps for a good person one would dare even to die— 8 but God shows his love for us in that while we were still sinners, Christ died for us. 9 Since, therefore, we have now been justified by his blood, much more shall we be saved by him from the wrath of God. 10 For if while we were enemies we were reconciled to God by the death of his Son, much more, now that we are reconciled, shall we be saved by his life. 11 More than that, we also rejoice in God through our Lord Jesus Christ, through whom we have now received reconciliation."
                       },
                       {
                           "reference":  "Romans 10:9-13",
                           "text":  "Because, if you confess with your mouth that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved. For with the heart one believes and is justified, and with the mouth one confesses and is saved. 11 For the Scripture says, “Everyone who believes in him will not be put to shame.” 12 For there is no distinction between Jew and Greek; for the same Lord is Lord of all, bestowing his riches on all who call on him. 13 For “everyone who calls on the name of the Lord will be saved.”"
                       },
                       {
                           "reference":  "Ephesians 2:8-10",
                           "text":  "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, 9 not a result of works, so that no one may boast. 10 For we are his workmanship, created in Christ Jesus for good works, which God prepared beforehand, that we should walk in them."
                       },
                       {
                           "reference":  "1 Thessalonians 5:9",
                           "text":  "For God has not destined us for wrath, but to obtain salvation through our Lord Jesus Christ,10 who died for us so that whether we are awake or asleep we might live with him."
                       },
                       {
                           "reference":  "1 Timothy 2:4-5",
                           "text":  "who desires all people to be saved and to come to the knowledge of the truth. 5 For there is one God, and there is one mediator between God and men, the man Christ Jesus."
                       },
                       {
                           "reference":  "Titus 2:11-12",
                           "text":  "For the grace of God has appeared, bringing salvation for all people, 12 training us to renounce ungodliness and worldly passions, and to live self-controlled, upright, and godly lives in the present age,"
                       },
                       {
                           "reference":  "Titus 3:4-5",
                           "text":  "But when the goodness and loving kindness of God our Savior appeared, he saved us, not because of works done by us in righteousness, but according to his own mercy, by the washing of regeneration and renewal of the Holy Spirit,"
                       },
                       {
                           "reference":  "1 Peter 3:18-22",
                           "text":  "For Christ also suffered once for sins, the righteous for the unrighteous, that he might bring us to God, being put to death in the flesh but made alive in the spirit, in which he went and proclaimed to the spirits in prison, because they formerly did not obey, when God\u0027s patience waited in the days of Noah, while the ark was being prepared, in which a few, that is, eight persons, were brought safely through water. Baptism, which corresponds to this, now saves you, not as a removal of dirt from the body but as an appeal to God for a good conscience, through the resurrection of Jesus Christ, who has gone into heaven and is at the right hand of God, with angels, authorities, and powers having been subjected to him."
                       }
                   ]
    },
    {
        "id":  4,
        "number":  4,
        "statement":  "Redeemed",
        "declaration":  "I am Redeemed / Bought",
        "stone":  "Red Jade",
        "image":  "Redeemed _Bought - Red Jade.png",
        "imagePath":  "assets/gems/gem-4.png",
        "verseCount":  18,
        "verses":  [
                       {
                           "reference":  "Job 19:25",
                           "text":  "For I know that my Redeemer lives, and at the last he will stand upon the earth."
                       },
                       {
                           "reference":  "Psalm 34:22",
                           "text":  "The Lord redeems the life of his servants; none of those who take refuge in him will be condemned."
                       },
                       {
                           "reference":  "Psalm 130:7",
                           "text":  "O Israel, hope in the Lord! For with the Lord there is steadfast love, and with him is plentiful redemption."
                       },
                       {
                           "reference":  "Isaiah 43:1",
                           "text":  "But now thus says the Lord, he who created you, O Jacob, he who formed you, O Israel: “Fear not, for I have redeemed you; I have called you by name, you are mine."
                       },
                       {
                           "reference":  "Isaiah 44:22",
                           "text":  "I have blotted out your transgressions like a cloud and your sins like mist; return to me, for I have redeemed you."
                       },
                       {
                           "reference":  "Matthew 20:28",
                           "text":  "Even as the Son of Man came not to be served but to serve, and to give his life as a ransom for many.”"
                       },
                       {
                           "reference":  "Romans 3:23-26",
                           "text":  "For all have sinned and fall short of the glory of God, and are justified by his grace as a gift, through the redemption that is in Christ Jesus, whom God put forward as a propitiation by his blood, to be received by faith. This was to show God\u0027s righteousness, because in his divine forbearance he had passed over former sins. It was to show his righteousness at the present time, so that he might be just and the justifier of the one who has faith in Jesus."
                       },
                       {
                           "reference":  "1 Corinthians 1:30",
                           "text":  "It is because of him (God) you are in Christ Jesus, who became to us wisdom from God, righteousness and sanctification and redemption,"
                       },
                       {
                           "reference":  "1 Corinthians 6:19-20",
                           "text":  "Or do you not know that your body is a temple of the Holy Spirit within you, whom you have from God? You are not your own, for you were bought with a price. So glorify God in your body."
                       },
                       {
                           "reference":  "Galatians 3:13",
                           "text":  "Christ redeemed us from the curse of the law by becoming a curse for us—for it is written, “Cursed is everyone who is hanged on a tree”—"
                       },
                       {
                           "reference":  "Galatians 4:4-5",
                           "text":  "But when the fullness of time had come, God sent forth his Son, born of woman, born under the law, 5 to redeem those who were under the law, so that we might receive adoption as sons."
                       },
                       {
                           "reference":  "Ephesians 1:7-8",
                           "text":  "In him we have redemption through his blood, the forgiveness of our trespasses, according to the riches of his grace,"
                       },
                       {
                           "reference":  "Colossians 1:13-14",
                           "text":  "He has delivered us from the domain of darkness and transferred us to the kingdom of his beloved Son, In whom we have redemption, the forgiveness of sins."
                       },
                       {
                           "reference":  "1 Timothy 2:5-6",
                           "text":  "For there is one God, and there is one mediator between God and men, the man Christ Jesus, 6 Who gave himself as a ransom for all, which is the testimony given at the proper time."
                       },
                       {
                           "reference":  "Titus 2:11-14",
                           "text":  "For the grace of God has appeared, bringing salvation for all people, 12 training us to renounce ungodliness and worldly passions, and to live self-controlled, upright, and godly lives in the present age, 13 waiting for our blessed hope, the appearing of the glory of our great God and Savior Jesus Christ, 14 who gave himself for us to redeem us from all lawlessness and to purify for himself a people for his own possession who are zealous for good works."
                       },
                       {
                           "reference":  "Hebrews 9:12-15",
                           "text":  "He entered once for all into the holy places, not by means of the blood of goats and calves but by means of his own blood, thus securing an eternal redemption. 13 For if the blood of goats and bulls, and the sprinkling of defiled persons with the ashes of a heifer, sanctify for the purification of the flesh, 14 how much more will the blood of Christ, who through the eternal Spirit offered himself without blemish to God, purify our conscience from dead works to serve the living God. Therefore he is the mediator of a new covenant, so that those who are called may receive the promised eternal inheritance, since a death has occurred that redeems them from the transgressions committed under the first covenant."
                       },
                       {
                           "reference":  "1 Peter 1:18-19",
                           "text":  "Knowing that you were ransomed from the futile ways inherited from your forefathers, not with perishable things such as silver or gold, but with the precious blood of Christ, like that of a lamb without blemish or spot."
                       },
                       {
                           "reference":  "Revelation 5:9-10",
                           "text":  "And they sang a new song, saying, “Worthy are you to take the scroll and to open its seals, for you were slain, and by your blood you ransomed people for God from every tribe and language and people and nation, and you have made them a kingdom and priests to our God, and they shall reign on the earth.”"
                       }
                   ]
    },
    {
        "id":  5,
        "number":  5,
        "statement":  "Forgiven to Forgive",
        "declaration":  "I am Forgiven to Forgive",
        "stone":  "Fluorite",
        "image":  "Forgiven to Forgive - Fluorite .png",
        "imagePath":  "assets/gems/gem-5.png",
        "verseCount":  26,
        "verses":  [
                       {
                           "reference":  "2 Chronicles 7:14",
                           "text":  "If my people who are called by my name humble themselves and pray and seek my face and turn from their wicked ways, then I will hear from heaven and will forgive their sin and heal their land. 15 Now my eyes will be open and my ears attentive to the prayer that is made in this place."
                       },
                       {
                           "reference":  "Psalm 25:11",
                           "text":  "For your name\u0027s sake, O Lord, pardon my guilt, for it is great."
                       },
                       {
                           "reference":  "Psalm 32:5",
                           "text":  "I acknowledged my sin to you, and I did not cover my iniquity;\nI said, “I will confess my transgressions to the Lord,” and you forgave the iniquity of my sin."
                       },
                       {
                           "reference":  "Psalm 86:5",
                           "text":  "For you, O Lord, are good and forgiving, abounding in steadfast love to all who call upon you."
                       },
                       {
                           "reference":  "Psalm 103:12",
                           "text":  "As far as the east is from the west, so far does he remove our transgressions from us."
                       },
                       {
                           "reference":  "Proverbs 28:13",
                           "text":  "Whoever conceals his transgressions will not prosper, but he who confesses and forsakes them will obtain mercy."
                       },
                       {
                           "reference":  "Isaiah 1:16-18",
                           "text":  "Wash yourselves; make yourselves clean; remove the evil of your deeds from before my eyes; cease to do evil, 17 learn to do good; seek justice, correct oppression; bring justice to the fatherless, plead the widow\u0027s cause.\n“Come now, let us reason together, says the Lord: though your sins are like scarlet, they shall be as white as snow; though they are red like crimson, they shall become like wool."
                       },
                       {
                           "reference":  "Isaiah 43:25",
                           "text":  "“I, I am he who blots out your transgressions for my own sake, and I will not remember your sins."
                       },
                       {
                           "reference":  "Isaiah 55:6-8",
                           "text":  "“Seek the Lord while he may be found; call upon him while he is near;\n7 let the wicked forsake his way, and the unrighteous man his thoughts;\nlet him return to the Lord, that he may have compassion on him, and to our God, for he will abundantly pardon.\n8 For my thoughts are not your thoughts, neither are your ways my ways, declares the Lord."
                       },
                       {
                           "reference":  "Joel 2:12-14",
                           "text":  "“Yet even now,” declares the Lord, “return to me with all your heart, with fasting, with weeping, and with mourning; 13and rend your hearts and not your garments.” Return to the Lord your God, for he is gracious and merciful, slow to anger, and abounding in steadfast love; and he relents over disaster. 14 Who knows whether he will not turn and relent, and leave a blessing behind him."
                       },
                       {
                           "reference":  "Micah 7:18-19",
                           "text":  "Who is a God like you, pardoning iniquity and passing over transgression for the remnant of his inheritance? He does not retain his anger forever, because he delights in steadfast love. 19 He will again have compassion on us; he will tread our iniquities underfoot. You will cast all our sins into the depths of the sea."
                       },
                       {
                           "reference":  "Matthew 6:9-15",
                           "text":  "“Our Father in heaven, hallowed be your name.\n10 Your kingdom come, your will be done, on earth as it is in heaven.\n11 Give us this day our daily bread, 12 and forgive us our debts, as we also have forgiven our debtors.\n13 And lead us not into temptation, but deliver us from evil.\n14 For if you forgive others their trespasses, your heavenly Father will also forgive you, 15 but if you do not forgive others their trespasses, neither will your Father forgive your trespasses."
                       },
                       {
                           "reference":  "Matthew 18:21-35",
                           "text":  "Peter came up and said to him, “Lord, how often will my brother sin against me, and I forgive him? As many as seven times?” 22 Jesus said to him, “I do not say to you seven times, but seventy-seven times. 23 “Therefore the kingdom of heaven may be compared to a king who wished to settle accounts with his servants. 24 When he began to settle, one was brought to him who owed him ten thousand talents. 25 And since he could not pay, his master ordered him to be sold, with his wife and children and all that he had, and payment to be made. 26 So the servant fell on his knees, imploring him, ‘Have patience with me, and I will pay you everything.’27 And out of pity for him, the master of that servant released him and forgave him the debt. 28 But when that same servant went out, he found one of his fellow servants who owed him a hundred denarii, and seizing him, he began to choke him, saying, ‘Pay what you owe.’29 So his fellow servant fell down and pleaded with him, ‘Have patience with me, and I will pay you.’ 30 He refused and went and put him in prison until he should pay the debt. 31 When his fellow servants saw what had taken place, they were greatly distressed, and they went and reported to their master all that had taken place. 32 Then his master summoned him and said to him, ‘You wicked servant! I forgave you all that debt because you pleaded with me. 33 And should not you have had mercy on your fellow servant, as I had mercy on you?’ 34 And in anger his master delivered him to the jailers, until he should pay all his debt. 35 So also my heavenly Father will do to every one of you, if you do not forgive your brother from your heart."
                       },
                       {
                           "reference":  "Matthew 26:27-28",
                           "text":  "And he took a cup, and when he had given thanks he gave it to them, saying, “Drink of it, all of you, 28 for this is my blood of the covenant, which is poured out for many for the forgiveness of sins."
                       },
                       {
                           "reference":  "Mark 11:25",
                           "text":  "And whenever you stand praying, forgive, if you have anything against anyone, so that your Father also who is in heaven may forgive you your trespasses.”"
                       },
                       {
                           "reference":  "Luke 6:37-38",
                           "text":  "“Judge not, and you will not be judged; condemn not, and you will not be condemned; forgive, and you will be forgiven; 38 give, and it will be given to you. Good measure, pressed down, shaken together, running over, will be put into your lap. For with the measure you use it will be measured back to you.”"
                       },
                       {
                           "reference":  "Acts 3:19-21",
                           "text":  "Repent therefore, and turn back, that your sins may be blotted out, 20 that times of refreshing may come from the presence of the Lord, and that he may send the Christ appointed for you, Jesus, 21 whom heaven must receive until the time for restoring all the things about which God spoke by the mouth of his holy prophets long ago."
                       },
                       {
                           "reference":  "Acts 13:38-39",
                           "text":  "Let it be known to you therefore, brothers, that through this man forgiveness of sins is proclaimed to you, 39 and by him everyone who believes is freed from everything from which you could not be freed by the law of Moses."
                       },
                       {
                           "reference":  "Romans 3:23-26",
                           "text":  "for all have sinned and fall short of the glory of God, 24 and are justified by his grace as a gift, through the redemption that is in Christ Jesus, 25 whom God put forward as a propitiation by his blood, to be received by faith. This was to show God\u0027s righteousness, because in his divine forbearance he had passed over former sins. 26 It was to show his righteousness at the present time, so that he might be just and the justifier of the one who has faith in Jesus."
                       },
                       {
                           "reference":  "Ephesians 1:7",
                           "text":  "In him we have redemption through his blood, the forgiveness of our trespasses, according to the riches of his grace."
                       },
                       {
                           "reference":  "Ephesians 4:30-32",
                           "text":  "And do not grieve the Holy Spirit of God, by whom you were sealed for the day of redemption. 31 Let all bitterness and wrath and anger and clamor and slander be put away from you, along with all malice. 32 Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you."
                       },
                       {
                           "reference":  "Colossians 1:12-14",
                           "text":  "He has delivered us from the domain of darkness and transferred us to the kingdom of his beloved Son, 14 in whom we have redemption, the forgiveness of sins."
                       },
                       {
                           "reference":  "Colossians 3:12-13",
                           "text":  "Put on then, as God\u0027s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience, 13 bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive."
                       },
                       {
                           "reference":  "Hebrews 9:22",
                           "text":  "Indeed, under the law almost everything is purified with blood, and without the shedding of blood there is no forgiveness of sins."
                       },
                       {
                           "reference":  "Hebrews 10:10-14, 18",
                           "text":  "And by that will we have been sanctified through the offering of the body of Jesus Christ once for all.11 And every priest stands daily at his service, offering repeatedly the same sacrifices, which can never take away sins. 12 But when Christ had offered for all time a single sacrifice for sins, he sat down at the right hand of God, 13 waiting from that time until his enemies should be made a footstool for his feet. 14 For by a single offering he has perfected for all time those who are being sanctified.\n18 Where there is forgiveness of these, there is no longer any offering for sin."
                       },
                       {
                           "reference":  "1 John 1:8-10",
                           "text":  "If we say we have no sin, we deceive ourselves, and the truth is not in us. 9 If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness. 10 If we say we have not sinned, we make him a liar, and his word is not in us."
                       }
                   ]
    },
    {
        "id":  6,
        "number":  6,
        "statement":  "Justified",
        "declaration":  "I am Justified",
        "stone":  "Diamond",
        "image":  "Justified - Diamond.png",
        "imagePath":  "assets/gems/gem-6.png",
        "verseCount":  12,
        "verses":  [
                       {
                           "reference":  "Romans 2:12-13",
                           "text":  "For all who have sinned without the law will also perish without the law, and all who have sinned under the law will be judged by the law. 13 For it is not the hearers of the law who are righteous before God, but the doers of the law who will be justified."
                       },
                       {
                           "reference":  "Romans 3:20-30",
                           "text":  "For by works of the law no human being will be justified in his sight, since through the law comes knowledge of sin. 21 But now the righteousness of God has been manifested apart from the law, although the Law and the Prophets bear witness to it— 22 the righteousness of God through faith in Jesus Christ for all who believe. For there is no distinction: 23 for all have sinned and fall short of the glory of God, 24 and are justified by his grace as a gift, through the redemption that is in Christ Jesus, 25 whom God put forward as a propitiation by his blood, to be received by faith. This was to show God\u0027s righteousness, because in his divine forbearance he had passed over former sins.26 It was to show his righteousness at the present time, so that he might be just and the justifier of the one who has faith in Jesus. 27 Then what becomes of our boasting? It is excluded. By what kind of law? By a law of works? No, but by the law of faith. 28 For we hold that one is justified by faith apart from works of the law."
                       },
                       {
                           "reference":  "Romans 4:1-25",
                           "text":  "What then shall we say was gained by Abraham, our forefather according to the flesh? 2 For if Abraham was justified by works, he has something to boast about, but not before God. 3 For what does the Scripture say? “Abraham believed God, and it was counted to him as righteousness.” 4 Now to the one who works, his wages are not counted as a gift but as his due. 5 And to the one who does not work but believes in him who justifies the ungodly, his faith is counted as righteousness, 6 just as David also speaks of the blessing of the one to whom God counts righteousness apart from works:\n7 “Blessed are those whose lawless deeds are forgiven,\nand whose sins are covered;\n8 blessed is the man against whom the Lord will not count his sin.”\n9 Is this blessing then only for the circumcised, or also for the uncircumcised? For we say that faith was counted to Abraham as righteousness. 10 How then was it counted to him? Was it before or after he had been circumcised? It was not after, but before he was circumcised. 11 He received the sign of circumcision as a seal of the righteousness that he had by faith while he was still uncircumcised. The purpose was to make him the father of all who believe without being circumcised, so that righteousness would be counted to them as well, 12 and to make him the father of the circumcised who are not merely circumcised but who also walk in the footsteps of the faith that our father Abraham had before he was circumcised. 13 For the promise to Abraham and his offspring that he would be heir of the world did not come through the law but through the righteousness of faith. 14 For if it is the adherents of the law who are to be the heirs, faith is null and the promise is void.15 For the law brings wrath, but where there is no law there is no transgression.\n16 That is why it depends on faith, in order that the promise may rest on grace and be guaranteed to all his offspring—not only to the adherent of the law but also to the one who shares the faith of Abraham, who is the father of us all, 17 as it is written, “I have made you the father of many nations”—in the presence of the God in whom he believed, who gives life to the dead and calls into existence the things that do not exist. 18 In hope he believed against hope, that he should become the father of many nations, as he had been told, “So shall your offspring be.” 19 He did not weaken in faith when he considered his own body, which was as good as dead (since he was about a hundred years old), or when he considered the barrenness of Sarah\u0027s womb. 20 No unbelief made him waver concerning the promise of God, but he grew strong in his faith as he gave glory to God, 21 fully convinced that God was able to do what he had promised. 22 That is why his faith was “counted to him as righteousness.” 23 But the words “it was counted to him” were not written for his sake alone, 24 but for ours also. It will be counted to us who believe in him who raised from the dead Jesus our Lord, 25 who was delivered up for our trespasses and raised for our justification."
                       },
                       {
                           "reference":  "Romans 5:1-21",
                           "text":  "Therefore, since we have been justified by faith, we have peace with God through our Lord Jesus Christ. 2 Through him we have also obtained access by faith into this grace in which we stand, and we rejoice in hope of the glory of God. 3 Not only that, but we rejoice in our sufferings, knowing that suffering produces endurance, 4 and endurance produces character, and character produces hope, 5 and hope does not put us to shame, because God\u0027s love has been poured into our hearts through the Holy Spirit who has been given to us. 6 For while we were still weak, at the right time Christ died for the ungodly. 7 For one will scarcely die for a righteous person—though perhaps for a good person one would dare even to die— 8 but God shows his love for us in that while we were still sinners, Christ died for us. 9 Since, therefore, we have now been justified by his blood, much more shall we be saved by him from the wrath of God. 10 For if while we were enemies we were reconciled to God by the death of his Son, much more, now that we are reconciled, shall we be saved by his life. 11 More than that, we also rejoice in God through our Lord Jesus Christ, through whom we have now received reconciliation. 12 Therefore, just as sin came into the world through one man, and death through sin, and so death spread to all men because all sinned— 13 for sin indeed was in the world before the law was given, but sin is not counted where there is no law. 14 Yet death reigned from Adam to Moses, even over those whose sinning was not like the transgression of Adam, who was a type of the one who was to come. 15 But the free gift is not like the trespass. For if many died through one man\u0027s trespass, much more have the grace of God and the free gift by the grace of that one man Jesus Christ abounded for many. 16 And the free gift is not like the result of that one man\u0027s sin. For the judgment following one trespass brought condemnation, but the free gift following many trespasses brought justification. 17 For if, because of one man\u0027s trespass, death reigned through that one man, much more will those who receive the abundance of grace and the free gift of righteousness reign in life through the one man Jesus Christ. 18 Therefore, as one trespass led to condemnation for all men, so one act of righteousness leads to justification and life for all men. 19 For as by the one man\u0027s disobedience the many were made sinners, so by the one man\u0027s obedience the many will be made righteous. 20 Now the law came in to increase the trespass, but where sin increased, grace abounded all the more, 21 so that, as sin reigned in death, grace also might reign through righteousness leading to eternal life through Jesus Christ our Lord."
                       },
                       {
                           "reference":  "Romans 8:30-33",
                           "text":  "And those whom he predestined he also called, and those whom he called he also justified, and those whom he justified he also glorified. 31 What then shall we say to these things? If God is for us, who can be against us?32 He who did not spare his own Son but gave him up for us all, how will he not also with him graciously give us all things? 33 Who shall bring any charge against God\u0027s elect? It is God who justifies."
                       },
                       {
                           "reference":  "1 Corinthians 6:9-11",
                           "text":  "Or do you not know that the unrighteous will not inherit the kingdom of God? Do not be deceived: neither the sexually immoral, nor idolaters, nor adulterers, nor men who practice homosexuality, 10 nor thieves, nor the greedy, nor drunkards, nor revilers, nor swindlers will inherit the kingdom of God. 11 And such were some of you. But you were washed, you were sanctified, you were justified in the name of the Lord Jesus Christ and by the Spirit of our God."
                       },
                       {
                           "reference":  "Galatians 2:16-20",
                           "text":  "Yet we know that a person is not justified by works of the law but through faith in Jesus Christ, so we also have believed in Christ Jesus, in order to be justified by faith in Christ and not by works of the law, because by works of the law no one will be justified. 17 But if, in our endeavor to be justified in Christ, we too were found to be sinners, is Christ then a servant of sin? Certainly not! 18 For if I rebuild what I tore down, I prove myself to be a transgressor. 19 For through the law I died to the law, so that I might live to God. 20 I have been crucified with Christ. It is no longer I who live, but Christ who lives in me. And the life I now live in the flesh I live by faith in the Son of God, who loved me and gave himself for me."
                       },
                       {
                           "reference":  "Galatians 3:8-11",
                           "text":  "And the Scripture, foreseeing that God would justify the Gentiles by faith, preached the gospel beforehand to Abraham, saying, “In you shall all the nations be blessed.” 9 So then, those who are of faith are blessed along with Abraham, the man of faith. 10 For all who rely on works of the law are under a curse; for it is written, “Cursed be everyone who does not abide by all things written in the Book of the Law, and do them.” 11 Now it is evident that no one is justified before God by the law, for “The righteous shall live by faith.”"
                       },
                       {
                           "reference":  "Galatians 3:24",
                           "text":  "So then, the law was our guardian until Christ came, in order that we might be justified by faith."
                       },
                       {
                           "reference":  "Titus 3:5-7",
                           "text":  "He saved us, not because of works done by us in righteousness, but according to his own mercy, by the washing of regeneration and renewal of the Holy Spirit, 6 whom he poured out on us richly through Jesus Christ our Savior, 7 so that being justified by his grace we might become heirs according to the hope of eternal life."
                       },
                       {
                           "reference":  "Hebrews 10:14",
                           "text":  "For by a single offering he has perfected for all time those who are being sanctified."
                       },
                       {
                           "reference":  "James 2:21-26",
                           "text":  "Was not Abraham our father justified by works when he offered up his son Isaac on the altar? 22 You see that faith was active along with his works, and faith was completed by his works; 23 and the Scripture was fulfilled that says, “Abraham believed God, and it was counted to him as righteousness”—and he was called a friend of God. 24 You see that a person is justified by works and not by faith alone. 25 And in the same way was not also Rahab the prostitute justified by works when she received the messengers and sent them out by another way? 26 For as the body apart from the spirit is dead, so also faith apart from works is dead."
                       }
                   ]
    },
    {
        "id":  7,
        "number":  7,
        "statement":  "Reconciled to God",
        "declaration":  "I am Reconciled to God",
        "stone":  "Chrysoberyl",
        "image":  "Reconciled to God - Chrysoberyl.png",
        "imagePath":  "assets/gems/gem-7.png",
        "verseCount":  5,
        "verses":  [
                       {
                           "reference":  "Romans 5:1",
                           "text":  "Therefore, since we have been justified by faith, we have peace with God through our Lord Jesus Christ."
                       },
                       {
                           "reference":  "Romans 5:6-11",
                           "text":  "For while we were still weak, at the right time Christ died for the ungodly. 7 For one will scarcely die for a righteous person—though perhaps for a good person one would dare even to die— 8 but God shows his love for us in that while we were still sinners, Christ died for us. 9 Since, therefore, we have now been justified by his blood, much more shall we be saved by him from the wrath of God. 10 For if while we were enemies we were reconciled to God by the death of his Son, much more, now that we are reconciled, shall we be saved by his life. 11 More than that, we also rejoice in God through our Lord Jesus Christ, through whom we have now received reconciliation."
                       },
                       {
                           "reference":  "2 Corinthians 5:17-21",
                           "text":  "Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come. 18 All this is from God, who through Christ reconciled us to himself and gave us the ministry of reconciliation; 19 that is, in Christ God was reconciling the world to himself, not counting their trespasses against them, and entrusting to us the message of reconciliation.20 Therefore, we are ambassadors for Christ, God making his appeal through us. We implore you on behalf of Christ, be reconciled to God. 21 For our sake he made him to be sin who knew no sin, so that in him we might become the righteousness of God."
                       },
                       {
                           "reference":  "Ephesians 2:13-18",
                           "text":  "But now in Christ Jesus you who once were far off have been brought near by the blood of Christ. 14 For he himself is our peace, who has made us both one and has broken down in his flesh the dividing wall of hostility 15 by abolishing the law of commandments expressed in ordinances, that he might create in himself one new man in place of the two, so making peace, 16 and might reconcile us both to God in one body through the cross, thereby killing the hostility. 17 And he came and preached peace to you who were far off and peace to those who were near. 18 For through him we both have access in one Spirit to the Father."
                       },
                       {
                           "reference":  "Colossians 1:19-22",
                           "text":  "For in him all the fullness of God was pleased to dwell, 20 and through him to reconcile to himself all things, whether on earth or in heaven, making peace by the blood of his cross. 21 And you, who once were alienated and hostile in mind, doing evil deeds, 22 he has now reconciled in his body of flesh by his death, in order to present you holy and blameless and above reproach before him."
                       }
                   ]
    },
    {
        "id":  8,
        "number":  8,
        "statement":  "Made Righteous",
        "declaration":  "I am Made Righteous",
        "stone":  "London Blue Topaz",
        "image":  "Made Righteous - London Blue Topaz.jpeg",
        "imagePath":  "assets/gems/gem-8.jpeg",
        "verseCount":  28,
        "verses":  [
                       {
                           "reference":  "Genesis 15:5-6",
                           "text":  "And he brought him outside and said, “Look toward heaven, and number the stars, if you are able to number them.” Then he said to him, “So shall your offspring be.” 6 And he believed the Lord, and he counted it to him as righteousness."
                       },
                       {
                           "reference":  "Psalm 5:12",
                           "text":  "For you bless the righteous, O Lord; you cover him with favor as with a shield."
                       },
                       {
                           "reference":  "Psalm 34:19",
                           "text":  "Many are the afflictions of the righteous, but the Lord delivers him out of them all."
                       },
                       {
                           "reference":  "Psalm 112:6",
                           "text":  "For the righteous will never be moved; he will be remembered forever."
                       },
                       {
                           "reference":  "Proverbs 21:21",
                           "text":  "\"Whoever pursues righteousness and love finds life, prosperity and honor\"."
                       },
                       {
                           "reference":  "Isaiah 46:12-13",
                           "text":  "“Listen to me, you stubborn of heart, you wo are far from righteous: I bring near my righteousness; it is not far off, and my salvation will not delay; I will put salvation in Zion, for Israel my glory.”"
                       },
                       {
                           "reference":  "Isaiah 61:10",
                           "text":  "I will greatly rejoice in the Lord; my soul shall exult in my God, for he has clothed me with the garments of salvation; he has covered me with the robe of righteousness, as a bridegroom decks himself like a priest with a beautiful headdress, and as a bride adorns herself with her jewels."
                       },
                       {
                           "reference":  "Proverbs 10:2",
                           "text":  "Treasures gained by wickedness do not profit, but righteousness delivers from death."
                       },
                       {
                           "reference":  "Proverbs 21:3",
                           "text":  "To do righteousness and justice is more acceptable to the Lord than sacrifice."
                       },
                       {
                           "reference":  "Malachi 4:2",
                           "text":  "But for you who fear my name, the sun of righteousness shall rise with healing in its wings. You shall go out leaping like calves from the stall."
                       },
                       {
                           "reference":  "Matthew 5:6",
                           "text":  "“Blessed are those who hunger and thirst for righteousness, for they shall be satisfied."
                       },
                       {
                           "reference":  "Matthew 5:20",
                           "text":  "For I tell you, unless your righteousness exceeds that of the scribes and Pharisees, you will never enter the kingdom of heaven."
                       },
                       {
                           "reference":  "Matthew 6:31-33",
                           "text":  "Therefore do not be anxious, saying, ‘What shall we eat?’ or ‘What shall we drink?’ or ‘What shall we wear?’ 32 For the Gentiles seek after all these things, and your heavenly Father knows that you need them all. 33 But seek first the kingdom of God and his righteousness, and all these things will be added to you."
                       },
                       {
                           "reference":  "Romans 1:16-17",
                           "text":  "For I am not ashamed of the gospel, for it is the power of God for salvation to everyone who believes, to the Jew first and also to the Greek.17 For in it the righteousness of God is revealed from faith for faith, as it is written, “The righteous shall live by faith.”"
                       },
                       {
                           "reference":  "Romans 3:21-30",
                           "text":  "But now the righteousness of God has been manifested apart from the law, although the Law and the Prophets bear witness to it— 22 the righteousness of God through faith in Jesus Christ for all who believe. For there is no distinction: 23 for all have sinned and fall short of the glory of God, 24 and are justified by his grace as a gift, through the redemption that is in Christ Jesus, 25 whom God put forward as a propitiation by his blood, to be received by faith. This was to show God\u0027s righteousness, because in his divine forbearance he had passed over former sins. 26 It was to show his righteousness at the present time, so that he might be just and the justifier of the one who has faith in Jesus. 27 Then what becomes of our boasting? It is excluded. By what kind of law? By a law of works? No, but by the law of faith. 28 For we hold that one is justified by faith apart from works of the law. 29 Or is God the God of Jews only? Is he not the God of Gentiles also? Yes, of Gentiles also, 30 since God is one—who will justify the circumcised by faith and the uncircumcised through faith."
                       },
                       {
                           "reference":  "Romans 5:17-21",
                           "text":  "For if, because of one man\u0027s trespass, death reigned through that one man, much more will those who receive the abundance of grace and the free gift of righteousness reign in life through the one man Jesus Christ. 18 Therefore, as one trespass led to condemnation for all men, so one act of righteousness leads to justification and life for all men. 19 For as by the one man\u0027s disobedience the many were made sinners, so by the one man\u0027s obedience the many will be made righteous. 20 Now the law came in to increase the trespass, but where sin increased, grace abounded all the more, 21 so that, as sin reigned in death, grace also might reign through righteousness leading to eternal life through Jesus Christ our Lord."
                       },
                       {
                           "reference":  "Romans 9:30-33 - 10:3-4",
                           "text":  "What shall we say, then? That Gentiles who did not pursue righteousness have attained it, that is, a righteousness that is by faith;31 but that Israel who pursued a law that would lead to righteousness did not succeed in reaching that law. 32 Why? Because they did not pursue it by faith, but as if it were based on works. They have stumbled over the stumbling stone, 33 as it is written,\n“Behold, I am laying in Zion a stone of stumbling, and a rock of offense;\nand whoever believes in him will not be put to shame.”\nBrothers, my heart\u0027s desire and prayer to God for them is that they may be saved. 2 For I bear them witness that they have a zeal for God, but not according to knowledge. For, being ignorant of the righteousness of God, and seeking to establish their own, they did not submit to God\u0027s righteousness. 4 For Christ is the end of the law for righteousness to everyone who believes."
                       },
                       {
                           "reference":  "2 Corinthians 5:21",
                           "text":  "For our sake he made him to be sin who knew no sin, so that in him we might become the righteousness of God."
                       },
                       {
                           "reference":  "Galatians 2:21",
                           "text":  "I do not nullify the grace of God, for if righteousness were through the law, then Christ died for no purpose."
                       },
                       {
                           "reference":  "Philippians 3:8-9",
                           "text":  "Indeed, I count everything as loss because of the surpassing worth of knowing Christ Jesus my Lord. For his sake I have suffered the loss of all things and count them as rubbish, in order that I may gain Christ 9 and be found in him, not having a righteousness of my own that comes from the law, but that which comes through faith in Christ, the righteousness from God that depends on faith"
                       },
                       {
                           "reference":  "1 Timothy 6:11-12",
                           "text":  "But as for you, O man of God, flee these things. Pursue righteousness, godliness, faith, love, steadfastness, gentleness. 12 Fight the good fight of the faith. Take hold of the eternal life to which you were called and about which you made the good confession in the presence of many witnesses."
                       },
                       {
                           "reference":  "2 Timothy 2:22",
                           "text":  "So flee youthful passions and pursue righteousness, faith, love, and peace, along with those who call on the Lord from a pure heart."
                       },
                       {
                           "reference":  "Titus 3:5",
                           "text":  "But when the goodness and loving kindness of God our Savior appeared, he saved us, not because of works done by us in righteousness, but according to his own mercy, by the washing of regeneration and renewal of the Holy Spirit,"
                       },
                       {
                           "reference":  "James 3:18",
                           "text":  "And a harvest of righteousness is sown in peace by those who make peace."
                       },
                       {
                           "reference":  "1 Peter 2:24",
                           "text":  "He himself bore our sins in his body on the tree, that we might die to sin and live to righteousness. By his wounds you have been healed."
                       },
                       {
                           "reference":  "1 Peter 3:18",
                           "text":  "For Christ also suffered once for sins, the righteous for the unrighteous, that he might bring us to God, being put to death in the flesh but made alive in the spirit,"
                       },
                       {
                           "reference":  "1 John 2:29",
                           "text":  "And now, little children, abide in him, so that when he appears we may have confidence and not shrink from him in shame at his coming. 29 If you know that he is righteous, you may be sure that everyone who practices righteousness has been born of him."
                       },
                       {
                           "reference":  "1 John 3:7",
                           "text":  "Little children, let no one deceive you. Whoever practices righteousness is righteous, as he is righteous."
                       }
                   ]
    },
    {
        "id":  9,
        "number":  9,
        "statement":  "Accepted",
        "declaration":  "I am Accepted",
        "stone":  "Aquamarine",
        "image":  "Accepted -Aquamarine.png",
        "imagePath":  "assets/gems/gem-9.png",
        "verseCount":  12,
        "verses":  [
                       {
                           "reference":  "Luke 15:4-7 — The Parable of the Lost Sheep",
                           "text":  "“Suppose one of you has a hundred sheep and loses one of them. Doesn’t he leave the ninety-nine in the open country and go after the lost sheep until he finds it? 5 And when he finds it, he joyfully puts it on his shoulders 6 and goes home. Then he calls his friends and neighbors together and says, ‘Rejoice with me; I have found my lost sheep.’ 7 I tell you that in the same way there will be more rejoicing in heaven over one sinner who repents than over ninety-nine righteous persons who do not need to repent."
                       },
                       {
                           "reference":  "Luke 15:11-24 — The Parable of the Lost son",
                           "text":  "And he said, “There was a man who had two sons. 12 And the younger of them said to his father, ‘Father, give me the share of property that is coming to me.’ And he divided his property between them. 13 Not many days later, the younger son gathered all he had and took a journey into a far country, and there he squandered his property in reckless living. 14 And when he had spent everything, a severe famine arose in that country, and he began to be in need. 15 So he went and hired himself out to one of the citizens of that country, who sent him into his fields to feed pigs. 16 And he was longing to be fed with the pods that the pigs ate, and no one gave him anything.\n17 “But when he came to himself, he said, ‘How many of my father\u0027s hired servants have more than enough bread, but I perish here with hunger! 18 I will arise and go to my father, and I will say to him, “Father, I have sinned against heaven and before you. 19 I am no longer worthy to be called your son. Treat me as one of your hired servants.”’ 20 And he arose and came to his father. But while he was still a long way off, his father saw him and felt compassion, and ran and embraced him and kissed him. 21 And the son said to him, ‘Father, I have sinned against heaven and before you. I am no longer worthy to be called your son.’ 22 But the father said to his servants, ‘Bring quickly the best robe, and put it on him, and put a ring on his hand, and shoes on his feet.23 And bring the fattened calf and kill it, and let us eat and celebrate. 24 For this my son was dead, and is alive again; he was lost, and is found.’ And they began to celebrate."
                       },
                       {
                           "reference":  "Luke 19:1-10 — Zacchaeus",
                           "text":  "He entered Jericho and was passing through. 2 And behold, there was a man named Zacchaeus. He was a chief tax collector and was rich. 3 And he was seeking to see who Jesus was, but on account of the crowd he could not, because he was small in stature. 4 So he ran on ahead and climbed up into a sycamore tree to see him, for he was about to pass that way. 5 And when Jesus came to the place, he looked up and said to him, “Zacchaeus, hurry and come down, for I must stay at your house today.” 6 So he hurried and came down and received him joyfully.7 And when they saw it, they all grumbled, “He has gone in to be the guest of a man who is a sinner.” 8 And Zacchaeus stood and said to the Lord, “Behold, Lord, the half of my goods I give to the poor. And if I have defrauded anyone of anything, I restore it fourfold.” 9 And Jesus said to him, “Today salvation has come to this house, since he also is a son of Abraham. 10 For the Son of Man came to seek and to save the lost.”"
                       },
                       {
                           "reference":  "John 6:37",
                           "text":  "All that the Father gives me will come to me, and whoever comes to me I will never cast out."
                       },
                       {
                           "reference":  "John 10:27-30",
                           "text":  "My sheep hear my voice, and I know them, and they follow me. 28 I give them eternal life, and they will never perish, and no one will snatch them out of my hand. 29 My Father, who has given them to me is greater than all, and no one is able to snatch them out of the Father\u0027s hand. 30 I and the Father are one.”"
                       },
                       {
                           "reference":  "Acts 10:34-35",
                           "text":  "Peter opened his mouth and said: “Truly I understand that God shows no partiality, 35 but in every nation anyone who fears him and does what is right is acceptable to him."
                       },
                       {
                           "reference":  "Romans 8:31-35",
                           "text":  "What then shall we say to these things? If God is for us, who can be against us? 32 He who did not spare his own Son but gave him up for us all, how will he not also with him graciously give us all things? 33 Who shall bring any charge against God\u0027s elect? It is God who justifies.34 Who is to condemn? Christ Jesus is the one who died—more than that, who was raised—who is at the right hand of God, who indeed is interceding for us. Who shall separate us from the love of Christ? Shall tribulation, or distress, or persecution, or famine, or nakedness, or danger, or sword?"
                       },
                       {
                           "reference":  "Romans 8:38-39",
                           "text":  "For I am sure that neither death nor life, nor angels nor rulers, nor things present nor things to come, nor powers, 39 nor height nor depth, nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "Galatians 3:26-29",
                           "text":  "For in Christ Jesus you are all sons of God, through faith.27 For as many of you as were baptized into Christ have put on Christ. 28 There is neither Jew nor Greek, there is neither slave nor free, there is no male and female, for you are all one in Christ Jesus. 29 And if you are Christ\u0027s, then you are Abraham\u0027s offspring, heirs according to promise."
                       },
                       {
                           "reference":  "Colossians 3:11",
                           "text":  "Here there is not Greek and Jew, circumcised and uncircumcised, barbarian, Scythian, slave, free; but Christ is all, and in all."
                       },
                       {
                           "reference":  "2 Timothy 2:15",
                           "text":  "Do your best to present yourself to God as one approved, a worker who has no need to be ashamed, rightly handling the word of truth."
                       },
                       {
                           "reference":  "1 Peter 2:10",
                           "text":  "Once you were not a people, but now you are God\u0027s people; once you had not received mercy, but now you have received mercy."
                       }
                   ]
    },
    {
        "id":  10,
        "number":  10,
        "statement":  "Cleansed",
        "declaration":  "I am Cleansed",
        "stone":  "Moissanite",
        "image":  "Cleansed - Moissanite.png",
        "imagePath":  "assets/gems/gem-10.png",
        "verseCount":  13,
        "verses":  [
                       {
                           "reference":  "Psalm 51:1-17",
                           "text":  "Have mercy on me, O God, according to your steadfast love;\naccording to your abundant mercy blot out my transgressions.\n2 Wash me thoroughly from my iniquity, and cleanse me from my sin!\n3 For I know my transgressions, and my sin is ever before me.\n4 Against you, you only, have I sinned and done what is evil in your sight,\nso that you may be justified in your words and blameless in your judgment.\n5 Behold, I was brought forth in iniquity, and in sin did my mother conceive me.\n6 Behold, you delight in truth in the inward being, and you teach me wisdom in the secret heart.\n7 Purge me with hyssop, and I shall be clean; wash me, and I shall be whiter than snow.\n8 Let me hear joy and gladness; let the bones that you have broken rejoice.\n9 Hide your face from my sins, and blot out all my iniquities.\n10 Create in me a clean heart, O God, and renew a right spirit within me.\n11 Cast me not away from your presence and take not your Holy Spirit from me.\n12 Restore to me the joy of your salvation and uphold me with a willing spirit.\n13 Then I will teach transgressors your ways, and sinners will return to you.\n14 Deliver me from blood guiltiness, O God, O God of my salvation, and my tongue will sing aloud of your righteousness.\n15 O Lord, open my lips, and my mouth will declare your praise.\n16 For you will not delight in sacrifice, or I would give it; you will not be pleased with a burnt offering.\n17 The sacrifices of God are a broken spirit; a broken and contrite heart, O God, you will not despise."
                       },
                       {
                           "reference":  "Psalm 103:12",
                           "text":  "As far as the east is from the west, so far does he remove our transgressions from us."
                       },
                       {
                           "reference":  "Isaiah 1:16-18",
                           "text":  "Wash yourselves; make yourselves clean; remove the evil of your deeds from before my eyes; cease to do evil, 17 learn to do good; seek justice, correct oppression; bring justice to the fatherless, plead the widow\u0027s cause. 18 “Come now, let us reason together, says the Lord: though your sins are like scarlet, they shall be as white as snow; though they are red like crimson, they shall become like wool."
                       },
                       {
                           "reference":  "Ezekiel 36:25-29",
                           "text":  "25 I will sprinkle clean water on you, and you shall be clean from all your uncleannesses, and from all your idols I will cleanse you. 26 And I will give you a new heart, and a new spirit I will put within you. And I will remove the heart of stone from your flesh and give you a heart of flesh. 27 And I will put my Spirit within you and cause you to walk in my statutes and be careful to obey my rules. 28 You shall dwell in the land that I gave to your fathers, and you shall be my people, and I will be your God. 29 And I will deliver you from all your uncleannesses."
                       },
                       {
                           "reference":  "John 13:6-10",
                           "text":  "6 He came to Simon Peter, who said to him, “Lord, do you wash my feet?” 7 Jesus answered him, “What I am doing you do not understand now, but afterward you will understand.” 8 Peter said to him, “You shall never wash my feet.” Jesus answered him, “If I do not wash you, you have no share with me.”9 Simon Peter said to him, “Lord, not my feet only but also my hands and my head!”10 Jesus said to him, “The one who has bathed does not need to wash, except for his feet, but is completely clean. And you are clean."
                       },
                       {
                           "reference":  "2 Corinthians 7:1",
                           "text":  "Since we have these promises, beloved, let us cleanse ourselves from every defilement of body and spirit, bringing holiness to completion in the fear of God."
                       },
                       {
                           "reference":  "2 Timothy 2:21",
                           "text":  "Therefore, if anyone cleanses himself from what is dishonorable, he will be a vessel for honorable use, set apart as holy, useful to the master of the house, ready for every good work."
                       },
                       {
                           "reference":  "Titus 2:11-14",
                           "text":  "For the grace of God has appeared, bringing salvation for all people, 12 training us to renounce ungodliness and worldly passions, and to live self-controlled, upright, and godly lives in the present age, 13 waiting for our blessed hope, the appearing of the glory of our great God and Savior Jesus Christ, 14 who gave himself for us to redeem us from all lawlessness and to purify for himself a people for his own possession who are zealous for good works."
                       },
                       {
                           "reference":  "Titus 3:5-7",
                           "text":  "he saved us, not because of works done by us in righteousness, but according to his own mercy, by the washing of regeneration and renewal of the Holy Spirit, 6 whom he poured out on us richly through Jesus Christ our Savior,"
                       },
                       {
                           "reference":  "Hebrews 9:12-14",
                           "text":  "he entered once for all into the holy places, not by means of the blood of goats and calves but by means of his own blood, thus securing an eternal redemption. 13 For if the blood of goats and bulls, and the sprinkling of defiled persons with the ashes of a heifer, sanctify for the purification of the flesh, 14 how much more will the blood of Christ, who through the eternal Spirit offered himself without blemish to God, purify our conscience from dead works to serve the living God."
                       },
                       {
                           "reference":  "Hebrews 10:22",
                           "text":  "Let us draw near with a true heart in full assurance of faith, with our hearts sprinkled clean from an evil conscience and our bodies washed with pure water."
                       },
                       {
                           "reference":  "James 4:8",
                           "text":  "Draw near to God, and he will draw near to you. Cleanse your hands, you sinners, and purify your hearts, you double-minded."
                       },
                       {
                           "reference":  "1 John 1:7-9",
                           "text":  "But if we walk in the light, as he is in the light, we have fellowship with one another, and the blood of Jesus his Son cleanses us from all sin. 8 If we say we have no sin, we deceive ourselves, and the truth is not in us. 9 If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness."
                       }
                   ]
    },
    {
        "id":  11,
        "number":  11,
        "statement":  "Sanctified",
        "declaration":  "I am Sanctified",
        "stone":  "Sapphire",
        "image":  "Sanctified - Sapphire.png",
        "imagePath":  "assets/gems/gem-11.png",
        "verseCount":  15,
        "verses":  [
                       {
                           "reference":  "Leviticus 20:7-8",
                           "text":  "Consecrate yourselves, therefore, and be holy, for I am the Lord your God.8 Keep my statutes and do them; I am the Lord who sanctifies you."
                       },
                       {
                           "reference":  "John 17:17-19",
                           "text":  "Sanctify them in the truth; your word is truth.18 As you sent me into the world, so I have sent them into the world. 19 And for their sake I consecrate myself, that they also may be sanctified in truth."
                       },
                       {
                           "reference":  "Acts 26:16-18",
                           "text":  "Paul’s Conversion\nBut rise and stand upon your feet, for I have appeared to you for this purpose, to appoint you as a servant and witness to the things in which you have seen me and to those in which I will appear to you,17 delivering you from your people and from the Gentiles—to whom I am sending you 18 to open their eyes, so that they may turn from darkness to light and from the power of Satan to God, that they may receive forgiveness of sins and a place among those who are sanctified by faith in me.’"
                       },
                       {
                           "reference":  "Romans 6:19-23",
                           "text":  "I am speaking in human terms, because of your natural limitations. For just as you once presented your members as slaves to impurity and to lawlessness leading to more lawlessness, so now present your members as slaves to righteousness leading to sanctification. 20 For when you were slaves of sin, you were free in regard to righteousness.21 But what fruit were you getting at that time from the things of which you are now ashamed? For the end of those things is death. 22 But now that you have been set free from sin and have become slaves of God, the fruit you get leads to sanctification and its end, eternal life. 23 For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "1 Corinthians 1:30",
                           "text":  "And because of him you are in Christ Jesus, who became to us wisdom from God, righteousness and sanctification and redemption."
                       },
                       {
                           "reference":  "1 Corinthians 6:9-11",
                           "text":  "Or do you not know that the unrighteous will not inherit the kingdom of God? Do not be deceived: neither the sexually immoral, nor idolaters, nor adulterers, nor men who practice homosexuality, 10 nor thieves, nor the greedy, nor drunkards, nor revilers, nor swindlers will inherit the kingdom of God. 11 And such were some of you. But you were washed, you were sanctified, you were justified in the name of the Lord Jesus Christ and by the Spirit of our God."
                       },
                       {
                           "reference":  "1 Corinthians 6:19-20",
                           "text":  "Or do you not know that your body is a temple of the Holy Spirit within you, whom you have from God? You are not your own, 20 for you were bought with a price. So glorify God in your body."
                       },
                       {
                           "reference":  "2 Corinthians 3:18",
                           "text":  "And we all, with unveiled face, beholding the glory of the Lord, are being transformed into the same image from one degree of glory to another. For this comes from the Lord who is the Spirit."
                       },
                       {
                           "reference":  "Philippians 1:6",
                           "text":  "And I am sure of this, that he who began a good work in you will bring it to completion at the day of Jesus Christ."
                       },
                       {
                           "reference":  "1 Thessalonians 4:3-8",
                           "text":  "For this is the will of God, your sanctification: that you abstain from sexual immorality; 4 that each one of you know how to control his own body in holiness and honor, 5 not in the passion of lust like the Gentiles who do not know God; 6 that no one transgress and wrong his brother in this matter, because the Lord is an avenger in all these things, as we told you beforehand and solemnly warned you.7 For God has not called us for impurity, but in holiness. 8 Therefore whoever disregards this, disregards not man but God, who gives his Holy Spirit to you."
                       },
                       {
                           "reference":  "1 Thessalonians 5:23-24",
                           "text":  "Now may the God of peace himself sanctify you completely and may your whole spirit and soul and body be kept blameless at the coming of our Lord Jesus Christ.24 He who calls you is faithful; he will surely do it."
                       },
                       {
                           "reference":  "Hebrews 2:10-11",
                           "text":  "For it was fitting that he, for whom and by whom all things exist, in bringing many sons to glory, should make the founder of their salvation perfect through suffering. 11 For he who sanctifies and those who are sanctified all have one source. That is why he is not ashamed to call them brothers"
                       },
                       {
                           "reference":  "Hebrews 10:10-14",
                           "text":  "And by that will we have been sanctified through the offering of the body of Jesus Christ once for all. 11 And every priest stands daily at his service, offering repeatedly the same sacrifices, which can never take away sins. 12 But when Christ had offered for all time a single sacrifice for sins, he sat down at the right hand of God, 13 waiting from that time until his enemies should be made a footstool for his feet. 14 For by a single offering he has perfected for all time those who are being sanctified."
                       },
                       {
                           "reference":  "Hebrews 13:12-15",
                           "text":  "So Jesus also suffered outside the gate in order to sanctify the people through his own blood. 13 Therefore let us go to him outside the camp and bear the reproach he endured. 14 For here we have no lasting city, but we seek the city that is to come. 15 Through him then let us continually offer up a sacrifice of praise to God, that is, the fruit of lips that acknowledge his name."
                       },
                       {
                           "reference":  "1 John 1:9",
                           "text":  "If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness."
                       }
                   ]
    },
    {
        "id":  12,
        "number":  12,
        "statement":  "Delivered",
        "declaration":  "I am Delivered",
        "stone":  "Quartz",
        "image":  "Delivered - Quartz Crystal.png",
        "imagePath":  "assets/gems/gem-12.png",
        "verseCount":  9,
        "verses":  [
                       {
                           "reference":  "Exodus 14:13",
                           "text":  "And Moses said to the people, “Fear not, stand firm, and see the salvation of the Lord, which he will work for you today. For the Egyptians whom you see today, you shall never see again. 14 The Lord will fight for you, and you have only to be silent.”"
                       },
                       {
                           "reference":  "Psalm 32:7",
                           "text":  "You are a hiding place for me; you preserve me from trouble; you surround me with shouts of deliverance."
                       },
                       {
                           "reference":  "Psalm 34:4",
                           "text":  "I sought the Lord, and he answered me and delivered me from all my fears."
                       },
                       {
                           "reference":  "Psalm 34:17",
                           "text":  "When the righteous cry for help, the Lord hears and delivers them out of all their troubles."
                       },
                       {
                           "reference":  "Psalm 50:14-15",
                           "text":  "Offer to God a sacrifice of thanksgiving, and perform your vows to the Most High, 15 and call upon me in the day of trouble; I will deliver you, and you shall glorify me.”"
                       },
                       {
                           "reference":  "Psalm 91",
                           "text":  "He who dwells in the shelter of the Most High will abide in the shadow of the Almighty.\n2 I will say to the Lord, “My refuge and my fortress, my God, in whom I trust.”\n3 For he will deliver you from the snare of the fowler and from the deadly pestilence.\n4 He will cover you with his pinions, and under his wings you will find refuge; his faithfulness is a shield and buckler.\n5 You will not fear the terror of the night, nor the arrow that flies by day,\n6 nor the pestilence that stalks in darkness, nor the destruction that wastes at noonday.\n7 A thousand may fall at your side, ten thousand at your right hand, but it will not come near you.\n8 You will only look with your eyes and see the recompense of the wicked.\n9 Because you have made the Lord your dwelling place— the Most High, who is my refuge—\n10 no evil shall be allowed to befall you, no plague come near your tent.\n11 For he will command his angels concerning you to guard you in all your ways.\n12 On their hands they will bear you up, lest you strike your foot against a stone.\n13 You will tread on the lion and the adder; the young lion and the serpent you will trample underfoot.\n14 “Because he holds fast to me in love, I will deliver him; I will protect him, because he knows my name.\n15 When he calls to me, I will answer him; I will be with him in trouble; I will rescue him and honor him.\n16 With long life I will satisfy him and show him my salvation.”"
                       },
                       {
                           "reference":  "Matthew 6:13",
                           "text":  "And lead us not into temptation but deliver us from evil."
                       },
                       {
                           "reference":  "Colossians 1:13-14",
                           "text":  "He has delivered us from the domain of darkness and transferred us to the kingdom of his beloved Son, 14 in whom we have redemption, the forgiveness of sins."
                       },
                       {
                           "reference":  "2 Thessalonians 3:1-3",
                           "text":  "Finally, brothers, pray for us, that the word of the Lord may speed ahead and be honored, as happened among you, 2 and that we may be delivered from wicked and evil men. For not all have faith. 3 But the Lord is faithful. He will establish you and guard you against the evil one."
                       }
                   ]
    },
    {
        "id":  13,
        "number":  13,
        "statement":  "Born Again",
        "declaration":  "I am Born Again",
        "stone":  "Kunzite",
        "image":  "Born Again - Kunzite.png",
        "imagePath":  "assets/gems/gem-13.png",
        "verseCount":  8,
        "verses":  [
                       {
                           "reference":  "John 1:12-13",
                           "text":  "But to all who did receive him, who believed in his name, he gave the right to become children of God, 13 who were born, not of blood nor of the will of the flesh nor of the will of man, but of God."
                       },
                       {
                           "reference":  "John 3:3-8",
                           "text":  "Jesus answered him, “Truly, truly, I say to you, unless one is born again he cannot see the kingdom of God.” 4 Nicodemus said to him, “How can a man be born when he is old? Can he enter a second time into his mother\u0027s womb and be born?” 5 Jesus answered, “Truly, truly, I say to you, unless one is born of water and the Spirit, he cannot enter the kingdom of God. 6 That which is born of the flesh is flesh, and that which is born of the Spirit is spirit. 7 Do not marvel that I said to you, ‘You must be born again.’ 8 The wind blows where it wishes, and you hear its sound, but you do not know where it comes from or where it goes. So it is with everyone who is born of the Spirit.”"
                       },
                       {
                           "reference":  "1 Peter 1:3-5",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ! According to his great mercy, he has caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead, 4 to an inheritance that is imperishable, undefiled, and unfading, kept in heaven for you, 5 who by God\u0027s power are being guarded through faith for a salvation ready to be revealed in the last time."
                       },
                       {
                           "reference":  "1 Peter 1:22-23",
                           "text":  "Having purified your souls by your obedience to the truth for a sincere brotherly love, love one another earnestly from a pure heart, 23 since you have been born again, not of perishable seed but of imperishable, through the living and abiding word of God"
                       },
                       {
                           "reference":  "1 John 2:29",
                           "text":  "If you know that he is righteous, you may be sure that everyone who practices righteousness has been born of him."
                       },
                       {
                           "reference":  "1 John 4:7",
                           "text":  "Beloved, let us love one another, for love is from God, and whoever loves has been born of God and knows God."
                       },
                       {
                           "reference":  "1 John 5:1-5",
                           "text":  "Everyone who believes that Jesus is the Christ has been born of God, and everyone who loves the Father loves whoever has been born of him. 2 By this we know that we love the children of God, when we love God and obey his commandments. 3 For this is the love of God, that we keep his commandments. And his commandments are not burdensome. 4 For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world—our faith. 5 Who is it that overcomes the world except the one who believes that Jesus is the Son of God?"
                       },
                       {
                           "reference":  "1 John 5:18",
                           "text":  "We know that everyone who has been born of God does not keep on sinning, but he who was born of God protects him, and the evil one does not touch him."
                       }
                   ]
    },
    {
        "id":  14,
        "number":  14,
        "statement":  "Made Holy",
        "declaration":  "I am Made Holy",
        "stone":  "Champagne Diamond",
        "image":  "Made Holy - Champagne Diamond.png",
        "imagePath":  "assets/gems/gem-14.png",
        "verseCount":  18,
        "verses":  [
                       {
                           "reference":  "Leviticus 20:26",
                           "text":  "You shall be holy to me, for I the Lord am holy and have separated you from the peoples, that you should be mine."
                       },
                       {
                           "reference":  "Psalm 4:3",
                           "text":  "But know that the Lord has set apart the godly for himself; the Lord hears when I call to him."
                       },
                       {
                           "reference":  "Isaiah 35:8",
                           "text":  "And a highway shall be there, and it shall be called the Way of Holiness; the unclean shall not pass over it. It shall belong to those who walk on the way; even if they are fools, they shall not go astray."
                       },
                       {
                           "reference":  "Psalm 16:1-3",
                           "text":  "Protect me, God, for I take refuge in You.\n2 I said to the Lord, “You are my Lord; I have nothing good besides You.”\n3 As for the saints who are on the earth, They are the majestic ones; all my delight is in them."
                       },
                       {
                           "reference":  "Psalm 37:28",
                           "text":  "For the Lord loves justice; he will not forsake his saints.\nThey are preserved forever, but the children of the wicked shall be cut off."
                       },
                       {
                           "reference":  "1 Corinthians 3:16-17",
                           "text":  "Do you not know that you are God\u0027s temple and that God\u0027s Spirit dwells in you? 17 If anyone destroys God\u0027s temple, God will destroy him. For God\u0027s temple is holy, and you are that temple."
                       },
                       {
                           "reference":  "2 Corinthians 6:15-18 - 7:1",
                           "text":  "“I will make my dwelling among them and walk among them and I will be their God, and they shall be my people. 17 Therefore go out from their midst, and be separate from them, says the Lord, and touch no unclean thing; then I will welcome you, 18 and I will be a father to you, and you shall be sons and daughters to me, says the Lord Almighty.” Since we have these promises, beloved, let us cleanse ourselves from every defilement of body and spirit, bringing holiness to completion in the fear of God."
                       },
                       {
                           "reference":  "Romans 8:26-27",
                           "text":  "Likewise the Spirit helps us in our weakness. For we do not know what to pray for as we ought, but the Spirit himself intercedes for us with groanings too deep for words. 27 And he who searches hearts knows what is the mind of the Spirit, because the Spirit intercedes for the saints according to the will of God."
                       },
                       {
                           "reference":  "Romans 12:1-2",
                           "text":  "I appeal to you therefore, brothers, by the mercies of God, to present your bodies as a living sacrifice, holy and acceptable to God, which is your spiritual worship. 2 Do not be conformed to this world, but be transformed by the renewal of your mind, that by testing you may discern what is the will of God, what is good and acceptable and perfect."
                       },
                       {
                           "reference":  "Ephesians 2:19",
                           "text":  "So then you are no longer strangers and aliens, but you are fellow citizens with the saints and members of the household of God."
                       },
                       {
                           "reference":  "Ephesians 5:3",
                           "text":  "But sexual immorality and all impurity or covetousness must not even be named among you, as is proper among saints."
                       },
                       {
                           "reference":  "1 Thessalonians 3:12-13",
                           "text":  "And may the Lord make you increase and abound in love for one another and for all, as we do for you,13 so that he may establish your hearts blameless in holiness before our God and Father, at the coming of our Lord Jesus with all his saints."
                       },
                       {
                           "reference":  "2 Timothy 1:9",
                           "text":  "God saved us and called us to a holy calling, not because of our works but because of his own purpose and grace, which he gave us in Christ Jesus before the ages began."
                       },
                       {
                           "reference":  "2 Timothy 2:21",
                           "text":  ""
                       },
                       {
                           "reference":  "Hebrews 12:12-15",
                           "text":  "Therefore, lift your drooping hands and strengthen your weak knees, 13 and make straight paths for your feet, so that what is lame may not be put out of joint but rather be healed. 14 Strive for peace with everyone, and for the holiness without which no one will see the Lord. 15 See to it that no one fails to obtain the grace of God; that no “root of bitterness” springs up and causes trouble, and by it many become defiled."
                       },
                       {
                           "reference":  "1 Peter 1:14-16",
                           "text":  "As obedient children, do not be conformed to the passions of your former ignorance, but as he who called you is holy, you also be holy in all your conduct, 16 since it is written, “You shall be holy, for I am holy.”"
                       },
                       {
                           "reference":  "2 Peter 2:9",
                           "text":  "But you are a chosen race, a royal priesthood, a holy nation, a people for his own possession, that you may proclaim the excellencies of him who called you out of darkness into his marvelous light."
                       },
                       {
                           "reference":  "Revelation 5:8-10",
                           "text":  "And when he had taken the scroll, the four living creatures and the twenty-four elders fell down before the Lamb, each holding a harp, and golden bowls full of incense, which are the prayers of the saints. 9 And they sang a new song, saying,\n“Worthy are you to take the scroll and to open its seals, for you were slain, and by your blood you ransomed people for God from every tribe and language and people and nation,\n10 and you have made them a kingdom and priests to our God, and they shall reign on the earth.”"
                       }
                   ]
    },
    {
        "id":  15,
        "number":  15,
        "statement":  "United with Christ",
        "declaration":  "I am United with Christ",
        "stone":  "Ametrine",
        "image":  "United with Christ - Ametrine.png",
        "imagePath":  "assets/gems/gem-15.png",
        "verseCount":  16,
        "verses":  [
                       {
                           "reference":  "John 15:4-5",
                           "text":  "Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me. 5 I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing."
                       },
                       {
                           "reference":  "John 17:20-23",
                           "text":  "“I do not ask for these only, but also for those who will believe in me through their word, 21 that they may all be one, just as you, Father, are in me, and I in you, that they also may be in us, so that the world may believe that you have sent me.22 The glory that you have given me I have given to them, that they may be one even as we are one, 23 I in them and you in me, that they may become perfectly one, so that the world may know that you sent me and loved them even as you loved me."
                       },
                       {
                           "reference":  "Romans 6:3-11",
                           "text":  "Do you not know that all of us who have been baptized into Christ Jesus were baptized into his death? 4 We were buried therefore with him by baptism into death, in order that, just as Christ was raised from the dead by the glory of the Father, we too might walk in newness of life. 5 For if we have been united with him in a death like his, we shall certainly be united with him in a resurrection like his.6 We know that our old self was crucified with him in order that the body of sin might be brought to nothing, so that we would no longer be enslaved to sin. 7 For one who has died has been set free from sin. 8 Now if we have died with Christ, we believe that we will also live with him. 9 We know that Christ, being raised from the dead, will never die again; death no longer has dominion over him. 10 For the death he died he died to sin, once for all, but the life he lives he lives to God.11 So you also must consider yourselves dead to sin and alive to God in Christ Jesus."
                       },
                       {
                           "reference":  "Romans 12:4-5",
                           "text":  "For as in one body we have many members, and the members do not all have the same function, 5 so we, though many, are one body in Christ, and individually members one of another."
                       },
                       {
                           "reference":  "1 Corinthians 1:26-30",
                           "text":  "For consider your calling, brothers: not many of you were wise according to worldly standards, not many were powerful, not many were of noble birth. 27 But God chose what is foolish in the world to shame the wise; God chose what is weak in the world to shame the strong; 28 God chose what is low and despised in the world, even things that are not, to bring to nothing things that are, 29 so that no human being might boast in the presence of God. 30 And because of him you are in Christ Jesus, who became to us wisdom from God, righteousness and sanctification and redemption, 31 so that, as it is written, “Let the one who boasts, boast in the Lord.”"
                       },
                       {
                           "reference":  "1 Corinthians 6:17",
                           "text":  "But he who is joined to the Lord becomes one spirit with him."
                       },
                       {
                           "reference":  "1 Corinthians 12:12-31",
                           "text":  "For just as the body is one and has many members, and all the members of the body, though many, are one body, so it is with Christ. 13 For in one Spirit we were all baptized into one body—Jews or Greeks, slaves or free—and all were made to drink of one Spirit.\n14 For the body does not consist of one member but of many. 15 If the foot should say, “Because I am not a hand, I do not belong to the body,” that would not make it any less a part of the body. 16 And if the ear should say, “Because I am not an eye, I do not belong to the body,” that would not make it any less a part of the body. 17 If the whole body were an eye, where would be the sense of hearing? If the whole body were an ear, where would be the sense of smell? 18 But as it is, God arranged the members in the body, each one of them, as he chose. 19 If all were a single member, where would the body be? 20 As it is, there are many parts, yet one body.\n21 The eye cannot say to the hand, “I have no need of you,” nor again the head to the feet, “I have no need of you.” 22 On the contrary, the parts of the body that seem to be weaker are indispensable, 23 and on those parts of the body that we think less honorable we bestow the greater honor, and our unpresentable parts are treated with greater modesty, 24 which our more presentable parts do not require. But God has so composed the body, giving greater honor to the part that lacked it, 25 that there may be no division in the body, but that the members may have the same care for one another. 26 If one member suffers, all suffer together; if one member is honored, all rejoice together.\n27 Now you are the body of Christ and individually members of it. 28 And God has appointed in the church first apostles, second prophets, third teachers, then miracles, then gifts of healing, helping, administrating, and various kinds of tongues. 29 Are all apostles? Are all prophets? Are all teachers? Do all work miracles? 30 Do all possess gifts of healing? Do all speak with tongues? Do all interpret? 31 But earnestly desire the higher gifts."
                       },
                       {
                           "reference":  "2 Corinthians 5:17",
                           "text":  "Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come."
                       },
                       {
                           "reference":  "Galatians 2:20",
                           "text":  "have been crucified with Christ. It is no longer I who live, but Christ who lives in me. And the life I now live in the flesh I live by faith in the Son of God, who loved me and gave himself for me."
                       },
                       {
                           "reference":  "Galatians 3:26-29",
                           "text":  "for in Christ Jesus you are all sons of God, through faith. 27 For as many of you as were baptized into Christ have put on Christ. 28 There is neither Jew nor Greek, there is neither slavenor free, there is no male and female, for you are all one in Christ Jesus. 29 And if you are Christ\u0027s, then you are Abraham\u0027s offspring, heirs according to promise."
                       },
                       {
                           "reference":  "Ephesians 2:4-6",
                           "text":  "But God, being rich in mercy, because of the great love with which he loved us, 5 even when we were dead in our trespasses, made us alive together with Christ—by grace you have been saved— 6 and raised us up with him and seated us with him in the heavenly places in Christ Jesus"
                       },
                       {
                           "reference":  "Ephesians 5:31-32",
                           "text":  "“Therefore a man shall leave his father and mother and hold fast to his wife, and the two shall become one flesh.” 32 This mystery is profound, and I am saying that it refers to Christ and the church."
                       },
                       {
                           "reference":  "Colossians 2:9-10",
                           "text":  "For in him the whole fullness of deity dwells bodily, 10 and you have been filled in him, who is the head of all rule and authority."
                       },
                       {
                           "reference":  "Hebrews 3:12-14",
                           "text":  "Take care, brothers, lest there be in any of you an evil, unbelieving heart, leading you to fall away from the living God. 13 But exhort one another every day, as long as it is called “today,” that none of you may be hardened by the deceitfulness of sin. 14 For we have come to share in Christ, if indeed we hold our original confidence firm to the end."
                       },
                       {
                           "reference":  "Hebrews 13:11-14",
                           "text":  "For the bodies of those animals whose blood is brought into the holy places by the high priest as a sacrifice for sin are burned outside the camp. 12 So Jesus also suffered outside the gate in order to sanctify the people through his own blood. 13 Therefore let us go to him outside the camp and bear the reproach he endured. 14 For here we have no lasting city, but we seek the city that is to come."
                       },
                       {
                           "reference":  "2 Peter 1:3-4",
                           "text":  "His divine power has granted to us all things that pertain to life and godliness, through the knowledge of him who called us to his own glory and excellence, 4 by which he has granted to us his precious and very great promises, so that through them you may become partakers of the divine nature, having escaped from the corruption that is in the world because of sinful desire."
                       }
                   ]
    },
    {
        "id":  16,
        "number":  16,
        "statement":  "Made Alive",
        "declaration":  "I am Made Alive",
        "stone":  "Green Topaz",
        "image":  "Made Alive Green Topaz.jpeg",
        "imagePath":  "assets/gems/gem-16.jpeg",
        "verseCount":  11,
        "verses":  [
                       {
                           "reference":  "John 10:10",
                           "text":  "The thief comes only to steal and kill and destroy. I came that they may have life and have it abundantly."
                       },
                       {
                           "reference":  "John 11:25-26",
                           "text":  "Jesus said to her, “I am the resurrection and the life. Whoever believes in me, though he die, yet shall he live, 26 and everyone who lives and believes in me shall never die. Do you believe this?”"
                       },
                       {
                           "reference":  "John 11:43-45",
                           "text":  "When he had said these things, he cried out with a loud voice, “Lazarus, come out.” 44 The man who had died came out, his hands and feet bound with linen strips, and his face wrapped with a cloth. Jesus said to them, “Unbind him, and let him go.”"
                       },
                       {
                           "reference":  "John 14:6",
                           "text":  "Jesus said to him, “I am the way, and the truth, and the life. No one comes to the Father except through me."
                       },
                       {
                           "reference":  "Ephesians 2:1-7",
                           "text":  "And you were dead in the trespasses and sins 2 in which you once walked, following the course of this world, following the prince of the power of the air, the spirit that is now at work in the sons of disobedience—3 among whom we all once lived in the passions of our flesh, carrying out the desires of the flesh and the mind, and were by nature children of wrath, like the rest of mankind. 4 But God, being rich in mercy, because of the great love with which he loved us, 5 even when we were dead in our trespasses, made us alive together with Christ—by grace you have been saved— 6 and raised us up with him and seated us with him in the heavenly places in Christ Jesus, 7 so that in the coming ages he might show the immeasurable riches of his grace in kindness toward us in Christ Jesus."
                       },
                       {
                           "reference":  "Colossians 3:1-4",
                           "text":  "If then you have been raised with Christ, seek the things that are above, where Christ is, seated at the right hand of God. 2 Set your minds on things that are above, not on things that are on earth. 3 For you have died, and your life is hidden with Christ in God. 4 When Christ who is your life appears, then you also will appear with him in glory."
                       },
                       {
                           "reference":  "1 Peter 3:18",
                           "text":  "For Christ also suffered once for sins, the righteous for the unrighteous, that he might bring us to God, being put to death in the flesh but made alive in the spirit."
                       },
                       {
                           "reference":  "1 Corinthians 15:20-22",
                           "text":  "But in fact Christ has been raised from the dead, the firstfruits of those who have fallen asleep. 21 For as by a man came death, by a man has come also the resurrection of the dead. 22 For as in Adam all die, so also in Christ shall all be made alive."
                       },
                       {
                           "reference":  "1 John 3:11-18",
                           "text":  "For this is the message that you have heard from the beginning, that we should love one another. 12 We should not be like Cain, who was of the evil one and murdered his brother. And why did he murder him? Because his own deeds were evil and his brother\u0027s righteous. 13 Do not be surprised, brothers, that the world hates you. 14 We know that we have passed out of death into life, because we love the brothers. Whoever does not love abides in death. 15 Everyone who hates his brother is a murderer, and you know that no murderer has eternal life abiding in him.\n16 By this we know love, that he laid down his life for us, and we ought to lay down our lives for the brothers. 17 But if anyone has the world\u0027s goods and sees his brother in need, yet closes his heart against him, how does God\u0027s love abide in him? 18 Little children, let us not love in word or talk but in deed and in truth."
                       },
                       {
                           "reference":  "1 John 5:11-12",
                           "text":  "And this is the testimony, that God gave us eternal life, and this life is in his Son. 12 Whoever has the Son has life; whoever does not have the Son of God does not have life."
                       },
                       {
                           "reference":  "Revelation 1:17-18",
                           "text":  "When I saw him, I fell at his feet as though dead. But he laid his right hand on me, saying, “Fear not, I am the first and the last, 18 and the living one. I died, and behold I am alive forevermore, and I have the keys of Death and Hades."
                       }
                   ]
    },
    {
        "id":  17,
        "number":  17,
        "statement":  "A New Creation",
        "declaration":  "I am a New Creation",
        "stone":  "Green Obsidian",
        "image":  "New Creation - Green Obsidian .png",
        "imagePath":  "assets/gems/gem-17.png",
        "verseCount":  11,
        "verses":  [
                       {
                           "reference":  "Isaiah 43:13, 18-19",
                           "text":  "13 Also henceforth I am he; there is none who can deliver from my hand; I work, and who can turn it back?”\n18 “Remember not the former things, nor consider the things of old. 19 Behold, I am doing a new thing; now it springs forth, do you not perceive it? I will make a way in the wilderness and rivers in the desert."
                       },
                       {
                           "reference":  "Ezekiel 11:19-20",
                           "text":  "And I will give them one heart, and a new spirit I will put within them. I will remove the heart of stone from their flesh and give them a heart of flesh, 20 that they may walk in my statutes and keep my rules and obey them. And they shall be my people, and I will be their God."
                       },
                       {
                           "reference":  "Romans 6:1-4",
                           "text":  "What shall we say then? Are we to continue in sin that grace may abound? 2 By no means! How can we who died to sin still live in it? 3 Do you not know that all of us who have been baptized into Christ Jesus were baptized into his death? 4 We were buried therefore with him by baptism into death, in order that, just as Christ was raised from the dead by the glory of the Father, we too might walk in newness of life."
                       },
                       {
                           "reference":  "Romans 7:4-6",
                           "text":  "Likewise, my brothers, you also have died to the law through the body of Christ, so that you may belong to another, to him who has been raised from the dead, in order that we may bear fruit for God. 5 For while we were living in the flesh, our sinful passions, aroused by the law, were at work in our members to bear fruit for death. 6 But now we are released from the law, having died to that which held us captive, so that we serve in the new way of the Spirit and not in the old way of the written code."
                       },
                       {
                           "reference":  "2 Corinthians 3:18",
                           "text":  "And we all, with unveiled face, beholding the glory of the Lord, are being transformed into the same image from one degree of glory to another. For this comes from the Lord who is the Spirit."
                       },
                       {
                           "reference":  "2 Corinthians 5:17-18",
                           "text":  "Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come. 18 All this is from God, who through Christ reconciled us to himself and gave us the ministry of reconciliation."
                       },
                       {
                           "reference":  "Galatians 2:20",
                           "text":  "I have been crucified with Christ. It is no longer I who live, but Christ who lives in me. And the life I now live in the flesh I live by faith in the Son of God, who loved me and gave himself for me."
                       },
                       {
                           "reference":  "Galatians 6:14-15",
                           "text":  "But far be it from me to boast except in the cross of our Lord Jesus Christ, by which the world has been crucified to me, and I to the world. 15 For neither circumcision counts for anything, nor uncircumcision, but a new creation."
                       },
                       {
                           "reference":  "Ephesians 4:22-24",
                           "text":  "Put off your old self, which belongs to your former manner of life and is corrupt through deceitful desires, 23 and to be renewed in the spirit of your minds,24 and to put on the new self, created after the likeness of God in true righteousness and holiness."
                       },
                       {
                           "reference":  "Colossians 3:1-17",
                           "text":  "If then you have been raised with Christ, seek the things that are above, where Christ is, seated at the right hand of God. 2 Set your minds on things that are above, not on things that are on earth. 3 For you have died, and your life is hidden with Christ in God. 4 When Christ who is your life appears, then you also will appear with him in glory. 5 Put to death therefore what is earthly in you: sexual immorality, impurity, passion, evil desire, and covetousness, which is idolatry. 6 On account of these the wrath of God is coming. 7 In these you too once walked, when you were living in them. 8 But now you must put them all away: anger, wrath, malice, slander, and obscene talk from your mouth. 9 Do not lie to one another, seeing that you have put off the old self with its practices 10 and have put on the new self, which is being renewed in knowledge after the image of its creator.11 Here there is not Greek and Jew, circumcised and uncircumcised, barbarian, Scythian, slave, free; but Christ is all, and in all. 12 Put on then, as God\u0027s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience, 13 bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive.14 And above all these put on love, which binds everything together in perfect harmony.15 And let the peace of Christ rule in your hearts, to which indeed you were called in one body. And be thankful. 16 Let the word of Christ dwell in you richly, teaching and admonishing one another in all wisdom, singing psalms and hymns and spiritual songs, with thankfulness in your hearts to God. 17 And whatever you do, in word or deed, do everything in the name of the Lord Jesus, giving thanks to God the Father through him."
                       },
                       {
                           "reference":  "Revelation 21:1-7",
                           "text":  "Then I saw a new heaven and a new earth, for the first heaven and the first earth had passed away, and the sea was no more. 2 And I saw the holy city, new Jerusalem, coming down out of heaven from God, prepared as a bride adorned for her husband.3 And I heard a loud voice from the throne saying, “Behold, the dwelling place of God is with man. He will dwell with them, and they will be his people, and God himself will be with them as their God. 4 He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away.” 5 And he who was seated on the throne said, “Behold, I am making all things new.” Also he said, “Write this down, for these words are trustworthy and true.” 6 And he said to me, “It is done! I am the Alpha and the Omega, the beginning and the end. To the thirsty I will give from the spring of the water of life without payment. 7 The one who conquers will have this heritage, and I will be his God and he will be my son."
                       }
                   ]
    },
    {
        "id":  18,
        "number":  18,
        "statement":  "Dead to Sin",
        "declaration":  "I am Dead to Sin",
        "stone":  "Smokey Quartz",
        "image":  "Dead to Sin - Smoky Quartz.jpg",
        "imagePath":  "assets/gems/gem-18.jpg",
        "verseCount":  31,
        "verses":  [
                       {
                           "reference":  "Psalm 32:5",
                           "text":  "I acknowledged my sin to you, and I did not cover my iniquity; I said, “I will confess my transgressions to the Lord,” and you forgave the iniquity of my sin."
                       },
                       {
                           "reference":  "Psalm 51",
                           "text":  "Have mercy on me, O God, according to your steadfast love; according to your abundant mercy\nblot out my transgressions.\n2 Wash me thoroughly from my iniquity, and cleanse me from my sin!\n3 For I know my transgressions, and my sin is ever before me.\n4 Against you, you only, have I sinned and done what is evil in your sight, so that you may be justified in your words and blameless in your judgment.\n5 Behold, I was brought forth in iniquity, and in sin did my mother conceive me.\n6 Behold, you delight in truth in the inward being, and you teach me wisdom in the secret heart.\n7 Purge me with hyssop, and I shall be clean; wash me, and I shall be whiter than snow.\n8 Let me hear joy and gladness; let the bones that you have broken rejoice.\n9 Hide your face from my sins, and blot out all my iniquities.\n10 Create in me a clean heart, O God, and renew a right spirit within me.\n11 Cast me not away from your presence, and take not your Holy Spirit from me.\n12 Restore to me the joy of your salvation, and uphold me with a willing spirit.\n13 Then I will teach transgressors your ways, and sinners will return to you.\n14 Deliver me from bloodguiltiness, O God, O God of my salvation, and my tongue will sing aloud of your righteousness.\n15 O Lord, open my lips, and my mouth will declare your praise.\n16 For you will not delight in sacrifice, or I would give it; you will not be pleased with a burnt offering.\n17 The sacrifices of God are a broken spirit; a broken and contrite heart, O God, you will not despise.\n18 Do good to Zion in your good pleasure; build up the walls of Jerusalem;\n19 then will you delight in right sacrifices, in burnt offerings and whole burnt offerings; then bulls will be offered on your altar."
                       },
                       {
                           "reference":  "Psalm 119:11",
                           "text":  "I have stored up your word in my heart, that I might not sin against you."
                       },
                       {
                           "reference":  "Psalm 119:133",
                           "text":  "Keep steady my steps according to your promise, and let no iniquity get dominion over me."
                       },
                       {
                           "reference":  "Proverbs 28:13",
                           "text":  "Whoever conceals his transgressions will not prosper, but he who confesses and forsakes them will obtain mercy."
                       },
                       {
                           "reference":  "Isaiah 59",
                           "text":  "Behold, the Lord\u0027s hand is not shortened, that it cannot save, or his ear dull, that it cannot hear;\n2 but your iniquities have made a separation between you and your God, and your sins have hidden his face from you so that he does not hear.\n3 For your hands are defiled with blood and your fingers with iniquity; your lips have spoken lies;\nyour tongue mutters wickedness.\n4 No one enters suit justly; no one goes to law honestly; they rely on empty pleas, they speak lies,\nthey conceive mischief and give birth to iniquity.\n5 They hatch adders\u0027 eggs; they weave the spider\u0027s web; he who eats their eggs dies, and from one that is crushed a viper is hatched.\n6 Their webs will not serve as clothing; men will not cover themselves with what they make.\nTheir works are works of iniquity, and deeds of violence are in their hands.\n7 Their feet run to evil, and they are swift to shed innocent blood; their thoughts are thoughts of iniquity;\ndesolation and destruction are in their highways.\n8 The way of peace they do not know, and there is no justice in their paths; they have made their roads crooked; no one who treads on them knows peace.\n9 Therefore justice is far from us, and righteousness does not overtake us;\nwe hope for light, and behold, darkness, and for brightness, but we walk in gloom.\n10 We grope for the wall like the blind;\nwe grope like those who have no eyes;\nwe stumble at noon as in the twilight,\namong those in full vigor we are like dead men.\n11 We all growl like bears; we moan and moan like doves; we hope for justice, but there is none; for salvation, but it is far from us.\n12 For our transgressions are multiplied before you, and our sins testify against us; for our transgressions are with us, and we know our iniquities:\n13 transgressing, and denying the Lord, and turning back from following our God, speaking oppression and revolt, conceiving and uttering from the heart lying words.\nJudgment and Redemption\n14 Justice is turned back, and righteousness stands far away; for truth has stumbled in the public squares,\nand uprightness cannot enter.\n15 Truth is lacking, and he who departs from evil makes himself a prey.\nThe Lord saw it, and it displeased him that there was no justice.\n16 He saw that there was no man, and wondered that there was no one to intercede; then his own arm brought him salvation, and his righteousness upheld him.\n17 He put on righteousness as a breastplate, and a helmet of salvation on his head; he put on garments of vengeance for clothing, and wrapped himself in zeal as a cloak.\n18 According to their deeds, so will he repay, wrath to his adversaries, repayment to his enemies; to the coastlands he will render repayment.\n19 So they shall fear the name of the Lord from the west, and his glory from the rising of the sun; for he will come like a rushing stream, which the wind of the Lord drives.\n20 “And a Redeemer will come to Zion, to those in Jacob who turn from transgression,” declares the Lord."
                       },
                       {
                           "reference":  "Micah 7:18-19",
                           "text":  "Who is a God like you, pardoning iniquity and passing over transgression for the remnant of his inheritance? He does not retain his anger forever, because he delights in steadfast love. 19 He will again have compassion on us; he will tread our iniquities underfoot. You will cast all our sins into the depths of the sea."
                       },
                       {
                           "reference":  "Matthew 7:3-5",
                           "text":  "Why do you see the speck that is in your brother\u0027s eye, but do not notice the log that is in your own eye? 4 Or how can you say to your brother, ‘Let me take the speck out of your eye,’ when there is the log in your own eye? 5 You hypocrite, first take the log out of your own eye, and then you will see clearly to take the speck out of your brother\u0027s eye."
                       },
                       {
                           "reference":  "Matthew 15:17-20",
                           "text":  "Do you not see that whatever goes into the mouth passes into the stomach and is expelled? 18 But what comes out of the mouth proceeds from the heart, and this defiles a person. 19 For out of the heart come evil thoughts, murder, adultery, sexual immorality, theft, false witness, slander.20 These are what defile a person. But to eat with unwashed hands does not defile anyone."
                       },
                       {
                           "reference":  "John 8:34-36",
                           "text":  "Jesus answered them, “Truly, truly, I say to you, everyone who practices sin is a slave to sin. 35 The slave does not remain in the house forever; the son remains forever. 36 So if the Son sets you free, you will be free indeed."
                       },
                       {
                           "reference":  "Romans 3:23-26",
                           "text":  "for all have sinned and fall short of the glory of God, 24 and are justified by his grace as a gift, through the redemption that is in Christ Jesus, 25 whom God put forward as a propitiation by his blood, to be received by faith. This was to show God\u0027s righteousness, because in his divine forbearance he had passed over former sins.26 It was to show his righteousness at the present time, so that he might be just and the justifier of the one who has faith in Jesus."
                       },
                       {
                           "reference":  "Romans 5:12-21",
                           "text":  "Therefore, just as sin came into the world through one man, and death through sin, and so death spread to all men because all sinned— 13 for sin indeed was in the world before the law was given, but sin is not counted where there is no law. 14 Yet death reigned from Adam to Moses, even over those whose sinning was not like the transgression of Adam, who was a type of the one who was to come. 15 But the free gift is not like the trespass. For if many died through one man\u0027s trespass, much more have the grace of God and the free gift by the grace of that one man Jesus Christ abounded for many. 16 And the free gift is not like the result of that one man\u0027s sin. For the judgment following one trespass brought condemnation, but the free gift following many trespasses brought justification. 17 For if, because of one man\u0027s trespass, death reigned through that one man, much more will those who receive the abundance of grace and the free gift of righteousness reign in life through the one man Jesus Christ.18 Therefore, as one trespass led to condemnation for all men, so one act of righteousness leads to justification and life for all men. 19 For as by the one man\u0027s disobedience the many were made sinners, so by the one man\u0027s obedience the many will be made righteous. 20 Now the law came in to increase the trespass, but where sin increased, grace abounded all the more, 21 so that, as sin reigned in death, grace also might reign through righteousness leading to eternal life through Jesus Christ our Lord."
                       },
                       {
                           "reference":  "Romans 6:1-23",
                           "text":  "What shall we say then? Are we to continue in sin that grace may abound? 2 By no means! How can we who died to sin still live in it? 3 Do you not know that all of us who have been baptized into Christ Jesus were baptized into his death? 4 We were buried therefore with him by baptism into death, in order that, just as Christ was raised from the dead by the glory of the Father, we too might walk in newness of life. 5 For if we have been united with him in a death like his, we shall certainly be united with him in a resurrection like his. 6 We know that our old self was crucified with him in order that the body of sin might be brought to nothing, so that we would no longer be enslaved to sin. 7 For one who has died has been set free from sin. 8 Now if we have died with Christ, we believe that we will also live with him. 9 We know that Christ, being raised from the dead, will never die again; death no longer has dominion over him. 10 For the death he died he died to sin, once for all, but the life he lives he lives to God. 11 So you also must consider yourselves dead to sin and alive to God in Christ Jesus.12 Let not sin therefore reign in your mortal body, to make you obey its passions.13 Do not present your members to sin as instruments for unrighteousness, but present yourselves to God as those who have been brought from death to life, and your members to God as instruments for righteousness. 14 For sin will have no dominion over you, since you are not under law but under grace.\nSlaves to Righteousness\n15 What then? Are we to sin because we are not under law but under grace? By no means! 16 Do you not know that if you present yourselves to anyone as obedient slaves, you are slaves of the one whom you obey, either of sin, which leads to death, or of obedience, which leads to righteousness? 17 But thanks be to God, that you who were once slaves of sin have become obedient from the heart to the standard of teaching to which you were committed, 18 and, having been set free from sin, have become slaves of righteousness. 19 I am speaking in human terms, because of your natural limitations. For just as you once presented your members as slaves to impurity and to lawlessness leading to more lawlessness, so now present your members as slaves to righteousness leading to sanctification. 20 For when you were slaves of sin, you were free in regard to righteousness. 21 But what fruit were you getting at that time from the things of which you are now ashamed? For the end of those things is death. 22 But now that you have been set free from sin and have become slaves of God, the fruit you get leads to sanctification and its end, eternal life. 23 For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "Romans 14:23b",
                           "text":  "For whatever does not proceed from faith is sin."
                       },
                       {
                           "reference":  "1 Corinthians 15:56-57",
                           "text":  "The sting of death is sin, and the power of sin is the law. 57 But thanks be to God, who gives us the victory through our Lord Jesus Christ."
                       },
                       {
                           "reference":  "2 Corinthians 7:1",
                           "text":  "Since we have these promises (see 2 Cor. 6), beloved, let us cleanse ourselves from every defilement of body and spirit, bringing holiness to completion in the fear of God."
                       },
                       {
                           "reference":  "Galatians 5:16-25",
                           "text":  "But I say, walk by the Spirit, and you will not gratify the desires of the flesh. 17 For the desires of the flesh are against the Spirit, and the desires of the Spirit are against the flesh, for these are opposed to each other, to keep you from doing the things you want to do. 18 But if you are led by the Spirit, you are not under the law. 19 Now the works of the flesh are evident: sexual immorality, impurity, sensuality, 20 idolatry, sorcery, enmity, strife, jealousy, fits of anger, rivalries, dissensions, divisions, 21 envy, drunkenness, orgies, and things like these. I warn you, as I warned you before, that those who do such things will not inherit the kingdom of God. 22 But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, 23 gentleness, self-control; against such things there is no law. 24 And those who belong to Christ Jesus have crucified the flesh with its passions and desires. 25 If we live by the Spirit, let us also keep in step with the Spirit. 26 Let us not become conceited, provoking one another, envying one another."
                       },
                       {
                           "reference":  "Galatians 6:1",
                           "text":  "Brothers, if anyone is caught in any transgression, you who are spiritual should restore him in a spirit of gentleness. Keep watch on yourself, lest you too be tempted."
                       },
                       {
                           "reference":  "Ephesians 1:7",
                           "text":  "In him we have redemption through his blood, the forgiveness of our trespasses, according to the riches of his grace."
                       },
                       {
                           "reference":  "Ephesians 2:1-10",
                           "text":  "And you were dead in the trespasses and sins 2 in which you once walked, following the course of this world, following the prince of the power of the air, the spirit that is now at work in the sons of disobedience— 3 among whom we all once lived in the passions of our flesh, carrying out the desires of the flesh and the mind, and were by nature children of wrath, like the rest of mankind. 4 But God, being rich in mercy, because of the great love with which he loved us, 5 even when we were dead in our trespasses, made us alive together with Christ—by grace you have been saved— 6 and raised us up with him and seated us with him in the heavenly places in Christ Jesus, 7 so that in the coming ages he might show the immeasurable riches of his grace in kindness toward us in Christ Jesus. 8 For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, 9 not a result of works, so that no one may boast. 10 For we are his workmanship, created in Christ Jesus for good works, which God prepared beforehand, that we should walk in them."
                       },
                       {
                           "reference":  "Ephesians 4:26-27",
                           "text":  "Be angry and do not sin; do not let the sun go down on your anger, 27 and give no opportunity to the devil."
                       },
                       {
                           "reference":  "Colossians 2:13-15",
                           "text":  "And you, who were dead in your trespasses and the uncircumcision of your flesh, God made alive together with him, having forgiven us all our trespasses, 14 by canceling the record of debt that stood against us with its legal demands. This he set aside, nailing it to the cross. 15 He disarmed the rulers and authorities and put them to open shame, by triumphing over them in him."
                       },
                       {
                           "reference":  "Hebrews 10:26-31",
                           "text":  "For if we go on sinning deliberately after receiving the knowledge of the truth, there no longer remains a sacrifice for sins, 27 but a fearful expectation of judgment, and a fury of fire that will consume the adversaries. 28 Anyone who has set aside the law of Moses dies without mercy on the evidence of two or three witnesses. 29 How much worse punishment, do you think, will be deserved by the one who has trampled underfoot the Son of God, and has profaned the blood of the covenant by which he was sanctified, and has outraged the Spirit of grace? 30 For we know him who said, “Vengeance is mine; I will repay.” And again, “The Lord will judge his people.” 31 It is a fearful thing to fall into the hands of the living God."
                       },
                       {
                           "reference":  "James 1:12-15",
                           "text":  "Blessed is the man who remains steadfast under trial, for when he has stood the test he will receive the crown of life, which God has promised to those who love him. 13 Let no one say when he is tempted, “I am being tempted by God,” for God cannot be tempted with evil, and he himself tempts no one. 14 But each person is tempted when he is lured and enticed by his own desire. 15 Then desire when it has conceived gives birth to sin, and sin when it is fully grown brings forth death."
                       },
                       {
                           "reference":  "James 4:17",
                           "text":  "So whoever knows the right thing to do and fails to do it, for him it is sin."
                       },
                       {
                           "reference":  "1 Peter 2:24-25",
                           "text":  "He himself bore our sins in his body on the tree, that we might die to sin and live to righteousness. By his wounds you have been healed. 25 For you were straying like sheep, but have now returned to the Shepherd and Overseer of your souls."
                       },
                       {
                           "reference":  "1 Peter 4:8",
                           "text":  "Above all, keep loving one another earnestly, since love covers a multitude of sins."
                       },
                       {
                           "reference":  "1 John 1:7-10",
                           "text":  "But if we walk in the light, as he is in the light, we have fellowship with one another, and the blood of Jesus his Son cleanses us from all sin. 8 If we say we have no sin, we deceive ourselves, and the truth is not in us. 9 If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness. 10 If we say we have not sinned, we make him a liar, and his word is not in us."
                       },
                       {
                           "reference":  "1 John 2:1-6",
                           "text":  "My little children, I am writing these things to you so that you may not sin. But if anyone does sin, we have an advocate with the Father, Jesus Christ the righteous. 2 He is the propitiation for our sins, and not for ours only but also for the sins of the whole world. 3 And by this we know that we have come to know him, if we keep his commandments. 4 Whoever says “I know him” but does not keep his commandments is a liar, and the truth is not in him,5 but whoever keeps his word, in him truly the love of God is perfected. By this we may know that we are in him: 6 whoever says he abides in him ought to walk in the same way in which he walked."
                       },
                       {
                           "reference":  "1 John 3:4-10",
                           "text":  "Everyone who makes a practice of sinning also practices lawlessness; sin is lawlessness.5 You know that he appeared in order to take away sins, and in him there is no sin. 6 No one who abides in him keeps on sinning; no one who keeps on sinning has either seen him or known him. 7 Little children, let no one deceive you. Whoever practices righteousness is righteous, as he is righteous. 8 Whoever makes a practice of sinning is of the devil, for the devil has been sinning from the beginning. The reason the Son of God appeared was to destroy the works of the devil. 9 No one born of God makes a practice of sinning, for God\u0027s seed abides in him; and he cannot keep on sinning, because he has been born of God. 10 By this it is evident who are the children of God, and who are the children of the devil: whoever does not practice righteousness is not of God, nor is the one who does not love his brother."
                       },
                       {
                           "reference":  "1 John 5:17",
                           "text":  "If anyone sees his brother committing a sin not leading to death, he shall ask, and God will give him life—to those who commit sins that do not lead to death. There is sin that leads to death; I do not say that one should pray for that. 17 All wrongdoing is sin, but there is sin that does not lead to death."
                       }
                   ]
    },
    {
        "id":  19,
        "number":  19,
        "statement":  "Free",
        "declaration":  "I am Free",
        "stone":  "Fire Opal",
        "image":  "Free - Fire Opal.png",
        "imagePath":  "assets/gems/gem-19.png",
        "verseCount":  14,
        "verses":  [
                       {
                           "reference":  "Psalm 118:5",
                           "text":  "Out of my distress I called on the Lord; the Lord answered me and set me free."
                       },
                       {
                           "reference":  "Isaiah 61:1",
                           "text":  "The Spirit of the Lord God is upon me, because the Lord has anointed me to bring good news to the poor; he has sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to those who are bound;"
                       },
                       {
                           "reference":  "John 8:31-36",
                           "text":  "So Jesus said to the Jews who had believed him, “If you abide in my word, you are truly my disciples, 32 and you will know the truth, and the truth will set you free.” 33 They answered him, “We are offspring of Abraham and have never been enslaved to anyone. How is it that you say, ‘You will become free’?” 34 Jesus answered them, “Truly, truly, I say to you, everyone who practices sin is a slave to sin. 35 The slave does not remain in the house forever; the son remains forever. 36 So if the Son sets you free, you will be free indeed."
                       },
                       {
                           "reference":  "Acts 13:38-39",
                           "text":  "Let it be known to you therefore, brothers, that through this man forgiveness of sins is proclaimed to you, 39 and by him everyone who believes is freed from everything from which you could not be freed by the law of Moses."
                       },
                       {
                           "reference":  "Romans 6:3-7",
                           "text":  "Or don’t you know that all of us who were baptized into Christ Jesus were baptized into his death? 4 We were therefore buried with him through baptism into death in order that, just as Christ was raised from the dead through the glory of the Father, we too may live a new life. 5 For if we have been united with him in a death like his, we will certainly also be united with him in a resurrection like his. 6 For we know that our old self was crucified with him so that the body ruled by sin might be done away with, that we should no longer be slaves to sin— 7 because anyone who has died has been set free from sin."
                       },
                       {
                           "reference":  "Romans 6:20-23",
                           "text":  "For when you were slaves of sin, you were free in regard to righteousness. 21 But what fruit were you getting at that time from the things of which you are now ashamed? For the end of those things is death. 22 But now that you have been set free from sin and have become slaves of God, the fruit you get leads to sanctification and its end, eternal life.23 For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "Romans 8:1-4",
                           "text":  "There is therefore now no condemnation for those who are in Christ Jesus. 2 For the law of the Spirit of life has set you free in Christ Jesus from the law of sin and death.3 For God has done what the law, weakened by the flesh, could not do. By sending his own Son in the likeness of sinful flesh and for sin, he condemned sin in the flesh, 4 in order that the righteous requirement of the law might be fulfilled in us, who walk not according to the flesh but according to the Spirit."
                       },
                       {
                           "reference":  "Romans 8:20-21",
                           "text":  "For the creation was subjected to futility, not willingly, but because of him who subjected it, in hope 21 that the creation itself will be set free from its bondage to corruption and obtain the freedom of the glory of the children of God."
                       },
                       {
                           "reference":  "1 Corinthians 6:12",
                           "text":  "“I have the right to do anything,” you say—but not everything is beneficial. “I have the right to do anything”—but I will not be mastered by anything."
                       },
                       {
                           "reference":  "1 Corinthians 9:19",
                           "text":  "Though I am free and belong to no one, I have made myself a slave to everyone, to win as many as possible."
                       },
                       {
                           "reference":  "2 Corinthians 3:17",
                           "text":  "Now the Lord is the Spirit, and where the Spirit of the Lord is, there is freedom."
                       },
                       {
                           "reference":  "Galatians 5:1",
                           "text":  "It is for freedom that Christ has set us free. Stand firm, then, and do not let yourselves be burdened again by a yoke of slavery."
                       },
                       {
                           "reference":  "Galatians 5:13-14",
                           "text":  "You, my brothers and sisters, were called to be free. But do not use your freedom to indulge the flesh; rather, serve one another humbly in love. 14 For the entire law is fulfilled in keeping this one command: “Love your neighbor as yourself.”"
                       },
                       {
                           "reference":  "1 Peter 2:16",
                           "text":  "Live as free people, but do not use your freedom as a cover-up for evil; live as God’s slaves."
                       }
                   ]
    },
    {
        "id":  20,
        "number":  20,
        "statement":  "Adopted",
        "declaration":  "I am Adopted",
        "stone":  "Amethyst",
        "image":  "Adopted - Amethyst .png",
        "imagePath":  "assets/gems/gem-20.png",
        "verseCount":  7,
        "verses":  [
                       {
                           "reference":  "Psalm 27:10",
                           "text":  "For my father and my mother have forsaken me, but the Lord will take me in."
                       },
                       {
                           "reference":  "Psalm 68:5-6",
                           "text":  "Father of the fatherless and protector of widows is God in his holy habitation. 6 God settles the solitary in a home; he leads out the prisoners to prosperity, but the rebellious dwell in a parched land."
                       },
                       {
                           "reference":  "John 1:12-13",
                           "text":  "But to all who did receive him, who believed in his name, he gave the right to become children of God, 13 who were born, not of blood nor of the will of the flesh nor of the will of man, but of God."
                       },
                       {
                           "reference":  "Romans 8:14-18",
                           "text":  "For all who are led by the Spirit of God are sons of God. 15 For you did not receive the spirit of slavery to fall back into fear, but you have received the Spirit of adoption as sons, by whom we cry, “Abba! Father!” 16 The Spirit himself bears witness with our spirit that we are children of God, 17 and if children, then heirs—heirs of God and fellow heirs with Christ, provided we suffer with him in order that we may also be glorified with him."
                       },
                       {
                           "reference":  "Romans 8:22-23",
                           "text":  "For we know that the whole creation has been groaning together in the pains of childbirth until now. 23 And not only the creation, but we ourselves, who have the firstfruits of the Spirit, groan inwardly as we wait eagerly for adoption as sons, the redemption of our bodies."
                       },
                       {
                           "reference":  "Galatians 4:4-7",
                           "text":  "But when the fullness of time had come, God sent forth his Son, born of woman, born under the law, 5 to redeem those who were under the law, so that we might receive adoption as sons. 6 And because you are sons, God has sent the Spirit of his Son into our hearts, crying, “Abba! Father!” 7 So you are no longer a slave, but a son, and if a son, then an heir through God."
                       },
                       {
                           "reference":  "Ephesians 1:4-5",
                           "text":  "Even as he chose us in him before the foundation of the world, that we should be holy and blameless before him. In love 5 he predestined us for adoption to himself as sons through Jesus Christ, according to the purpose of his will."
                       }
                   ]
    },
    {
        "id":  21,
        "number":  21,
        "statement":  "Royalty, Crowned",
        "declaration":  "I am Royalty / Crowned",
        "stone":  "Gold Crown",
        "image":  "Royalty _ Crowned - Gold Crown.png",
        "imagePath":  "assets/gems/gem-21.png",
        "verseCount":  14,
        "verses":  [
                       {
                           "reference":  "Psalm 8:3-8",
                           "text":  "When I look at your heavens, the work of your fingers, the moon and the stars, which you have set in place, 4 what is man that you are mindful of him, and the son of man that you care for him?\n5 Yet you have made him a little lower than the heavenly beings and crowned him with glory and honor.\n6 You have given him dominion over the works of your hands; you have put all things under his feet,\n7 all sheep and oxen, and also the beasts of the field,\n8 the birds of the heavens, and the fish of the sea, whatever passes along the paths of the seas."
                       },
                       {
                           "reference":  "Psalm 103:2-4",
                           "text":  "Bless the Lord, O my soul, and forget not all his benefits,\n3 who forgives all your iniquity, who heals all your diseases,\n4 who redeems your life from the pit, who crowns you with steadfast love and mercy,"
                       },
                       {
                           "reference":  "Isaiah 61",
                           "text":  "The Spirit of the Lord God is upon me, because the Lord has anointed me to bring good news to the poor; he has sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to those who are bound;\n2 to proclaim the year of the Lord\u0027s favor, and the day of vengeance of our God; to comfort all who mourn;\n3 to grant to those who mourn in Zion— to give them a beautiful headdress instead of ashes, the oil of gladness instead of mourning, the garment of praise instead of a faint spirit; that they may be called oaks of righteousness, the planting of the Lord, that he may be glorified.\n4 They shall build up the ancient ruins; they shall raise up the former devastations; they shall repair the ruined cities, the devastations of many generations.\n5 Strangers shall stand and tend your flocks; foreigners shall be your plowmen and vinedressers;\n6 but you shall be called the priests of the Lord; they shall speak of you as the ministers of our God; you shall eat the wealth of the nations, and in their glory you shall boast.\n7 Instead of your shame there shall be a double portion; instead of dishonor they shall rejoice in their lot; therefore in their land they shall possess a double portion; they shall have everlasting joy.\n8 For I the Lord love justice; I hate robbery and wrong; I will faithfully give them their recompense,\nand I will make an everlasting covenant with them.\n9 Their offspring shall be known among the nations, and their descendants in the midst of the peoples; all who see them shall acknowledge them, that they are an offspring the Lord has blessed.\n10 I will greatly rejoice in the Lord; my soul shall exult in my God, for he has clothed me with the garments of salvation; he has covered me with the robe of righteousness,\nas a bridegroom decks himself like a priest with a beautiful headdress, and as a bride adorns herself with her jewels.\n11 For as the earth brings forth its sprouts, and as a garden causes what is sown in it to sprout up, so the Lord God will cause righteousness and praise to sprout up before all the nations."
                       },
                       {
                           "reference":  "Isaiah 62:3",
                           "text":  "You shall be a crown of beauty in the hand of the Lord, and a royal diadem in the hand of your God."
                       },
                       {
                           "reference":  "Zechariah 9:16",
                           "text":  "On that day the Lord their God will save them, as the flock of his people;\nfor like the jewels of a crown they shall shine on his land."
                       },
                       {
                           "reference":  "1 Corinthians 9:24-27",
                           "text":  "Do you not know that in a race all the runners run, but only one receives the prize? So run that you may obtain it. 25 Every athlete exercises self-control in all things. They do it to receive a perishable wreath, but we an imperishable. 26 So I do not run aimlessly; I do not box as one beating the air. 27 But I discipline my body and keep it under control, lest after preaching to others I myself should be disqualified."
                       },
                       {
                           "reference":  "2 Timothy 4:7-8",
                           "text":  "I have fought the good fight, I have finished the race, I have kept the faith. 8 Henceforth there is laid up for me the crown of righteousness, which the Lord, the righteous judge, will award to me on that day, and not only to me but also to all who have loved his appearing."
                       },
                       {
                           "reference":  "James 1:12",
                           "text":  "Blessed is the man who remains steadfast under trial, for when he has stood the test he will receive the crown of life, which God has promised to those who love him."
                       },
                       {
                           "reference":  "1 Peter 2:9",
                           "text":  "But you are a chosen race, a royal priesthood, a holy nation, a people for his own possession, that you may proclaim the excellencies of him who called you out of darkness into his marvelous light."
                       },
                       {
                           "reference":  "1 Peter 5:1-5",
                           "text":  "So I exhort the elders among you, as a fellow elder and a witness of the sufferings of Christ, as well as a partaker in the glory that is going to be revealed: 2 shepherd the flock of God that is among you, exercising oversight, not under compulsion, but willingly, as God would have you; not for shameful gain, but eagerly; 3 not domineering over those in your charge, but being examples to the flock. 4 And when the chief Shepherd appears, you will receive the unfading crown of glory. 5 Likewise, you who are younger, be subject to the elders. Clothe yourselves, all of you, with humility toward one another, for “God opposes the proud but gives grace to the humble.”"
                       },
                       {
                           "reference":  "Revelation 2:10",
                           "text":  "Do not fear what you are about to suffer. Behold, the devil is about to throw some of you into prison, that you may be tested, and for ten days you will have tribulation. Be faithful unto death, and I will give you the crown of life."
                       },
                       {
                           "reference":  "Revelation 3:10-12",
                           "text":  "Because you have kept my word about patient endurance, I will keep you from the hour of trial that is coming on the whole world, to try those who dwell on the earth. 11 I am coming soon. Hold fast what you have, so that no one may seize your crown. 12 The one who conquers, I will make him a pillar in the temple of my God. Never shall he go out of it, and I will write on him the name of my God, and the name of the city of my God, the new Jerusalem, which comes down from my God out of heaven, and my own new name."
                       },
                       {
                           "reference":  "Revelation 4:10-11",
                           "text":  "the twenty-four elders fall down before him who is seated on the throne and worship him who lives forever and ever. They cast their crowns before the throne, saying,\n11 “Worthy are you, our Lord and God,\nto receive glory and honor and power,\nfor you created all things,\nand by your will they existed and were created.”"
                       },
                       {
                           "reference":  "Revelation 5:6-10",
                           "text":  "And between the throne and the four living creatures and among the elders I saw a Lamb standing, as though it had been slain, with seven horns and with seven eyes, which are the seven spirits of God sent out into all the earth. 7 And he went and took the scroll from the right hand of him who was seated on the throne. 8 And when he had taken the scroll, the four living creatures and the twenty-four elders fell down before the Lamb, each holding a harp, and golden bowls full of incense, which are the prayers of the saints. 9 And they sang a new song, saying,\n“Worthy are you to take the scroll\nand to open its seals,\nfor you were slain, and by your blood you ransomed people for God\nfrom every tribe and language and people and nation,\n10 and you have made them a kingdom and priests to our God,\nand they shall reign on the earth.”"
                       }
                   ]
    },
    {
        "id":  22,
        "number":  22,
        "statement":  "A Child of God, Heir",
        "declaration":  "I am a Child of God / Heir",
        "stone":  "Morganite",
        "image":  "Child of God _ Heir - Morganite.png",
        "imagePath":  "assets/gems/gem-22.png",
        "verseCount":  17,
        "verses":  [
                       {
                           "reference":  "Psalm 2:8",
                           "text":  "Ask of me, and I will make the nations your heritage, and the ends of the earth your possession."
                       },
                       {
                           "reference":  "Psalm 16:5-6",
                           "text":  "The Lord is my chosen portion and my cup; you hold my lot. 6 The lines have fallen for me in pleasant places; indeed, I have a beautiful inheritance."
                       },
                       {
                           "reference":  "Matthew 5:9",
                           "text":  "Blessed are the peacemakers, for they shall be called sons of God."
                       },
                       {
                           "reference":  "Matthew 19:29",
                           "text":  "And everyone who has left houses or brothers or sisters or father or mother or children or lands, for my name\u0027s sake, will receive a hundredfold and will inherit eternal life."
                       },
                       {
                           "reference":  "John 1:9-12",
                           "text":  "The true light, which gives light to everyone, was coming into the world. 10 He was in the world, and the world was made through him, yet the world did not know him. 11 He came to his own, and his own people did not receive him. 12 But to all who did receive him, who believed in his name, he gave the right to become children of God, 13 who were born, not of blood nor of the will of the flesh nor of the will of man, but of God."
                       },
                       {
                           "reference":  "Acts 20:32",
                           "text":  "And now I commend you to God and to the word of his grace, which is able to build you up and to give you the inheritance among all those who are sanctified."
                       },
                       {
                           "reference":  "Romans 8:14-17",
                           "text":  "For all who are led by the Spirit of God are sons of God. 15 For you did not receive the spirit of slavery to fall back into fear, but you have received the Spirit of adoption as sons, by whom we cry, “Abba! Father!” 16 The Spirit himself bears witness with our spirit that we are children of God, 17 and if children, then heirs - heirs of God and fellow heirs with Christ, provided we suffer with him in order that we may also be glorified with him."
                       },
                       {
                           "reference":  "2 Corinthians 6:16-18",
                           "text":  "What agreement has the temple of God with idols? For we are the temple of the living God; as God said, “I will make my dwelling among them and walk among them, and I will be their God, and they shall be my people.17 Therefore go out from their midst, and be separate from them, says the Lord, and touch no unclean thing; then I will welcome you, 18 and I will be a father to you, and you shall be sons and daughters to me, says the Lord Almighty.”"
                       },
                       {
                           "reference":  "Galatians 3:26-29",
                           "text":  "26 for in Christ Jesus you are all sons of God, through faith.27 For as many of you as were baptized into Christ have put on Christ. 28 There is neither Jew nor Greek, there is neither slave nor free, there is no male and female, for you are all one in Christ Jesus. 29 And if you are Christ\u0027s, then you are Abraham\u0027s offspring, heirs according to promise."
                       },
                       {
                           "reference":  "Galatians 4:7",
                           "text":  "So you are no longer a slave, but a son, and if a son, then an heir through God."
                       },
                       {
                           "reference":  "Ephesians 1:11-14",
                           "text":  "In him we have obtained an inheritance, having been predestined according to the purpose of him who works all things according to the counsel of his will, 12 so that we who were the first to hope in Christ might be to the praise of his glory. 13 In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit, 14 who is the guarantee of our inheritance until we acquire possession of it, to the praise of his glory."
                       },
                       {
                           "reference":  "Colossians 1:12",
                           "text":  "Giving thanks to the Father, who has qualified you to share in the inheritance of the saints in light."
                       },
                       {
                           "reference":  "Colossians 3:23-24",
                           "text":  "Whatever you do, work heartily, as for the Lord and not for men, knowing that from the Lord you will receive the inheritance as your reward. You are serving the Lord Christ."
                       },
                       {
                           "reference":  "Titus 3:7",
                           "text":  "So that being justified by his grace we might become heirs according to the hope of eternal life."
                       },
                       {
                           "reference":  "Hebrews 9:15",
                           "text":  "Therefore he is the mediator of a new covenant, so that those who are called may receive the promised eternal inheritance, since a death has occurred that redeems them from the transgressions committed under the first covenant."
                       },
                       {
                           "reference":  "1 Peter 1:3-5",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ! According to his great mercy, he has caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead, 4 to an inheritance that is imperishable, undefiled, and unfading, kept in heaven for you, 5 who by God\u0027s power are being guarded through faith for a salvation ready to be revealed in the last time."
                       },
                       {
                           "reference":  "1 John 3:1-2",
                           "text":  "See what kind of love the Father has given to us, that we should be called children of God; and so we are. The reason why the world does not know us is that it did not know him. 2 Beloved, we are God\u0027s children now, and what we will be has not yet appeared; but we know that when he appears we shall be like him, because we shall see him as he is."
                       }
                   ]
    },
    {
        "id":  23,
        "number":  23,
        "statement":  "Healed",
        "declaration":  "I am Healed",
        "stone":  "Heliodor",
        "image":  "Healed - Heliodor.png",
        "imagePath":  "assets/gems/gem-23.png",
        "verseCount":  21,
        "verses":  [
                       {
                           "reference":  "Psalm 30:1-3",
                           "text":  "I will extol you, O Lord, for you have drawn me up and have not let my foes rejoice over me. 2 O Lord my God, I cried to you for help, and you have healed me. 3 O Lord, you have brought up my soul from Sheol; you restored me to life from among those who go down to the pit."
                       },
                       {
                           "reference":  "Psalm 41:1-3",
                           "text":  "Blessed is the one who considers the poor! In the day of trouble the Lord delivers him; 2 the Lord protects him and keeps him alive; he is called blessed in the land; you do not give him up to the will of his enemies. 3 The Lord sustains him on his sickbed; in his illness you restore him to full health. As for me, I said, “O Lord, be gracious to me; heal me, for I have sinned against you!”"
                       },
                       {
                           "reference":  "Psalm 103:2-5",
                           "text":  "Bless the Lord, O my soul, and forget not all his benefits, 3 who forgives all your iniquity, who heals all your diseases, 4 who redeems your life from the pit, who crowns you with steadfast love and mercy, 5 who satisfies you with good so that your youth is renewed like the eagle\u0027s."
                       },
                       {
                           "reference":  "Psalm 147:3",
                           "text":  "He heals the brokenhearted and binds up their wounds."
                       },
                       {
                           "reference":  "Proverbs 3:5-8",
                           "text":  "Trust in the Lord with all your heart, and do not lean on your own understanding. 6 In all your ways acknowledge him, and he will make straight your paths. 7 Be not wise in your own eyes; fear the Lord and turn away from evil. 8 It will be healing to your flesh and refreshment to your bones."
                       },
                       {
                           "reference":  "Proverbs 4:20-22",
                           "text":  "My son, be attentive to my words; incline your ear to my sayings. 21 Let them not escape from your sight; keep them within your heart. 22 For they are life to those who find them, and healing to all their flesh."
                       },
                       {
                           "reference":  "Isaiah 42:3",
                           "text":  "A bruised reed he will not break, and a faintly burning wick he will not quench; he will faithfully bring forth justice."
                       },
                       {
                           "reference":  "Isaiah 53:5",
                           "text":  "But he was pierced for our transgressions; he was crushed for our iniquities; him was the chastisement that brought us peace, and with his wounds we are healed."
                       },
                       {
                           "reference":  "Isaiah 58:6-8",
                           "text":  "“Is not this the fast that I choose; to loose the bonds of wickedness, to undo the straps of the yoke, to le t the oppressed go free, and to break every yoke? 7 Is it not to share your bread with the hungry and bring the homeless poor into your house; when you see the naked, to cover him, and not to hide yourself from your own flesh? 8 Then shall your light break forth like the dawn, and your healing shall spring up speedily; your righteousness shall go before you; the glory of the Lord shall be your rear guard."
                       },
                       {
                           "reference":  "Malachi 4:2",
                           "text":  "But for you who fear my name, the sun of righteousness shall rise with healing in its wings. You shall go out leaping like calves from the stall."
                       },
                       {
                           "reference":  "Matthew 8:5-13 — The Faith of a Centurion",
                           "text":  "When he had entered Capernaum, a centurion came forward to him, appealing to him, 6 “Lord, my servant is lying paralyzed at home, suffering terribly.” 7 And he said to him, “I will come and heal him.” 8 But the centurion replied, “Lord, I am not worthy to have you come under my roof, but only say the word, and my servant will be healed. 9 For I too am a man under authority, with soldiers under me. And I say to one, ‘Go,’ and he goes, and to another, ‘Come,’ and he comes, and to my servant, ‘Do this,’ and he does it.” 10 When Jesus heard this, he marveled and said to those who followed him, “Truly, I tell you, with no one in Israel have I found such faith. 11 I tell you, many will come from east and west and recline at table with Abraham, Isaac, and Jacob in the kingdom of heaven, 12 while the sons of the kingdom will be thrown into the outer darkness. In that place there will be weeping and gnashing of teeth.” 13 And to the centurion Jesus said, “Go; let it be done for you as you have believed.” And the servant was healed at that very moment."
                       },
                       {
                           "reference":  "Matthew 8:14-17",
                           "text":  "And when Jesus entered Peter\u0027s house, he saw his mother-in-law lying sick with a fever. 15 He touched her hand, and the fever left her, and she rose and began to serve him. 16 That evening they brought to him many who were oppressed by demons, and he cast out the spirits with a word and healed all who were sick. 17 This was to fulfill what was spoken by the prophet Isaiah: “He took our illnesses and bore our diseases.”"
                       },
                       {
                           "reference":  "Mark 2:1-12 — Jesus heals a paralytic",
                           "text":  "And when he returned to Capernaum after some days, it was reported that he was at home. 2 And many were gathered together, so that there was no more room, not even at the door. And he was preaching the word to them. 3 And they came, bringing to him a paralytic carried by four men. 4 And when they could not get near him because of the crowd, they removed the roof above him, and when they had made an opening, they let down the bed on which the paralytic lay. 5 And when Jesus saw their faith, he said to the paralytic, “Son, your sins are forgiven.” 6 Now some of the scribes were sitting there, questioning in their hearts, 7 “Why does this man speak like that? He is blaspheming! Who can forgive sins but God alone?” 8 And immediately Jesus, perceiving in his spirit that they thus questioned within themselves, said to them, “Why do you question these things in your hearts? 9 Which is easier, to say to the paralytic, ‘Your sins are forgiven,’ or to say, ‘Rise, take up your bed and walk’? 10 But that you may know that the Son of Man has authority on earth to forgive sins”—he said to the paralytic— 11 “I say to you, rise, pick up your bed, and go home.” 12 And he rose and immediately picked up his bed and went out before them all, so that they were all amazed and glorified God, saying, “We never saw anything like this!”"
                       },
                       {
                           "reference":  "Mark 10:46-52 — Jesus heals blind Bartimaeus",
                           "text":  "And they came to Jericho. And as he was leaving Jericho with his disciples and a great crowd, Bartimaeus, a blind beggar, the son of Timaeus, was sitting by the roadside. 47 And when he heard that it was Jesus of Nazareth, he began to cry out and say, “Jesus, Son of David, have mercy on me!” 48 And many rebuked him, telling him to be silent. But he cried out all the more, “Son of David, have mercy on me!” 49 And Jesus stopped and said, “Call him.” And they called the blind man, saying to him, “Take heart. Get up; he is calling you.”50 And throwing off his cloak, he sprang up and came to Jesus.51 And Jesus said to him, “What do you want me to do for you?” And the blind man said to him, “Rabbi, let me recover my sight.”52 And Jesus said to him, “Go your way; your faith has made you well.” And immediately he recovered his sight and followed him on the way."
                       },
                       {
                           "reference":  "Luke 8:42-48 — Jesus heals a bleeding woman",
                           "text":  "As Jesus went, the people pressed around him.43 And there was a woman who had had a discharge of blood for twelve years, and though she had spent all her living on physicians, she could not be healed by anyone. 44 She came up behind him and touched the fringe of his garment, and immediately her discharge of blood ceased.45 And Jesus said, “Who was it that touched me?” When all denied it, Peter said, “Master, the crowds surround you and are pressing in on you!”46 But Jesus said, “Someone touched me, for I perceive that power has gone out from me.” 47 And when the woman saw that she was not hidden, she came trembling, and falling down before him declared in the presence of all the people why she had touched him, and how she had been immediately healed. 48 And he said to her, “Daughter, your faith has made you well; go in peace.”"
                       },
                       {
                           "reference":  "Luke 17:11-19 — The Ten Lepers",
                           "text":  "On the way to Jerusalem he was passing along between Samaria and Galilee. 12 And as he entered a village, he was met by ten lepers, who stood at a distance 13 and lifted up their voices, saying, “Jesus, Master, have mercy on us.” 14 When he saw them he said to them, “Go and show yourselves to the priests.” And as they went they were cleansed. 15 Then one of them, when he saw that he was healed, turned back, praising God with a loud voice; 16 and he fell on his face at Jesus\u0027 feet, giving him thanks. Now he was a Samaritan. 17 Then Jesus answered, “Were not ten cleansed? Where are the nine? 18 Was no one found to return and give praise to God except this foreigner?” 19 And he said to him, “Rise and go your way; your faith has made you well.”"
                       },
                       {
                           "reference":  "John 9:1-7",
                           "text":  "As he passed by, he saw a man blind from birth. 2 And his disciples asked him, “Rabbi, who sinned, this man or his parents, that he was born blind?” 3 Jesus answered, “It was not that this man sinned, or his parents, but that the works of God might be displayed in him. 4 We must work the works of him who sent me while it is day; night is coming, when no one can work. 5 As long as I am in the world, I am the light of the world.” 6 Having said these things, he spit on the ground and made mud with the saliva. Then he anointed the man\u0027s eyes with the mud 7 and said to him, “Go, wash in the pool of Siloam” (which means Sent). So he went and washed and came back seeing."
                       },
                       {
                           "reference":  "John 11:38-44 — The death and resurrection of Lazarus",
                           "text":  "Now a certain man was ill, Lazarus of Bethany, the village of Mary and her sister Martha. 2 It was Mary who anointed the Lord with ointment and wiped his feet with her hair, whose brother Lazarus was ill. 3 So the sisters sent to him, saying, “Lord, he whom you love is ill.” 4 But when Jesus heard it he said, “This illness does not lead to death. It is for the glory of God, so that the Son of God may be glorified through it.” 5 Now Jesus loved Martha and her sister and Lazarus. 6 So, when he heard that Lazarus was ill, he stayed two days longer in the place where he was. 7 Then after this he said to the disciples, “Let us go to Judea again.” 8 The disciples said to him, “Rabbi, the Jews were just now seeking to stone you, and are you going there again?” 9 Jesus answered, “Are there not twelve hours in the day? If anyone walks in the day, he does not stumble, because he sees the light of this world. 10 But if anyone walks in the night, he stumbles, because the light is not in him.” 11 After saying these things, he said to them, “Our friend Lazarus has fallen asleep, but I go to awaken him.” 12 The disciples said to him, “Lord, if he has fallen asleep, he will recover.” 13 Now Jesus had spoken of his death, but they thought that he meant taking rest in sleep. 14 Then Jesus told them plainly, “Lazarus has died, 15 and for your sake I am glad that I was not there, so that you may believe. But let us go to him.” 16 So Thomas, called the Twin, said to his fellow disciples, “Let us also go, that we may die with him.”17 Now when Jesus came, he found that Lazarus had already been in the tomb four days. 18 Bethany was near Jerusalem, about two miles off, 19 and many of the Jews had come to Martha and Mary to console them concerning their brother. 20 So when Martha heard that Jesus was coming, she went and met him, but Mary remained seated in the house. 21 Martha said to Jesus, “Lord, if you had been here, my brother would not have died. 22 But even now I know that whatever you ask from God, God will give you.” 23 Jesus said to her, “Your brother will rise again.” 24 Martha said to him, “I know that he will rise again in the resurrection on the last day.” 25 Jesus said to her, “I am the resurrection and the life. Whoever believes in me, though he die, yet shall he live, 26 and everyone who lives and believes in me shall never die. Do you believe this?” 27 She said to him, “Yes, Lord; I believe that you are the Christ, the Son of God, who is coming into the world.”28 When she had said this, she went and called her sister Mary, saying in private, “The Teacher is here and is calling for you.” 29 And when she heard it, she rose quickly and went to him. 30 Now Jesus had not yet come into the village but was still in the place where Martha had met him. 31 When the Jews who were with her in the house, consoling her, saw Mary rise quickly and go out, they followed her, supposing that she was going to the tomb to weep there. 32 Now when Mary came to where Jesus was and saw him, she fell at his feet, saying to him, “Lord, if you had been here, my brother would not have died.” 33 When Jesus saw her weeping, and the Jews who had come with her also weeping, he was deeply moved in his spirit and greatly troubled. 34 And he said, “Where have you laid him?” They said to him, “Lord, come and see.”35 Jesus wept. 36 So the Jews said, “See how he loved him!” 37 But some of them said, “Could not he who opened the eyes of the blind man also have kept this man from dying?”38 Then Jesus, deeply moved again, came to the tomb. It was a cave, and a stone lay against it. 39 Jesus said, “Take away the stone.” Martha, the sister of the dead man, said to him, “Lord, by this time there will be an odor, for he has been dead four days.”40 Jesus said to her, “Did I not tell you that if you believed you would see the glory of God?” 41 So they took away the stone. And Jesus lifted up his eyes and said, “Father, I thank you that you have heard me. 42 I knew that you always hear me, but I said this on account of the people standing around, that they may believe that you sent me.” 43 When he had said these things, he cried out with a loud voice, “Lazarus, come out.” 44 The man who had died came out, his hands and feet bound with linen strips, and his face wrapped with a cloth. Jesus said to them, “Unbind him, and let him go.”"
                       },
                       {
                           "reference":  "1 Peter 2:24",
                           "text":  "He himself bore our sins in his body on the tree, that we might die to sin and live to righteousness. By his wounds you have been healed."
                       },
                       {
                           "reference":  "James 5:14-16",
                           "text":  "Is anyone among you sick? Let him call for the elders of the church, and let them pray over him, anointing him with oil in the name of the Lord.15 And the prayer of faith will save the one who is sick, and the Lord will raise him up. And if he has committed sins, he will be forgiven. 16 Therefore, confess your sins to one another and pray for one another, that you may be healed. The prayer of a righteous person has great power as it is working."
                       },
                       {
                           "reference":  "Revelation 22:1-2",
                           "text":  "Then the angel showed me the river of the water of life, bright as crystal, flowing from the throne of God and of the Lamb 2 through the middle of the street of the city; also, on either side of the river, the tree of life with its twelve kinds of fruit, yielding its fruit each month. The leaves of the tree were for the healing of the nations."
                       }
                   ]
    },
    {
        "id":  24,
        "number":  24,
        "statement":  "A Vessel of Goodness",
        "declaration":  "I am a Vessel of God’s Goodness",
        "stone":  "Garnet",
        "image":  "Vessel of God_s Goodness - Garnet.png",
        "imagePath":  "assets/gems/gem-24.png",
        "verseCount":  20,
        "verses":  [
                       {
                           "reference":  "Exodus 34:8-10",
                           "text":  "Oh, taste and see that the Lord is good! Blessed is the man who takes refuge in him! 9 Oh, fear the Lord, you his saints, for those who fear him have no lack! 10 The young lions suffer want and hunger; but those who seek the Lord lack no good thing."
                       },
                       {
                           "reference":  "Ezra 3:10-12",
                           "text":  "And when the builders laid the foundation of the temple of the Lord, the priests in their vestments came forward with trumpets, and the Levites, the sons of Asaph, with cymbals, to praise the Lord, according to the directions of David king of Israel. 11 And they sang responsively, praising and giving thanks to the Lord, “For he is good, for his steadfast love endures forever toward Israel.”"
                       },
                       {
                           "reference":  "Psalm 16:2",
                           "text":  "I say to the Lord, “You are my Lord; I have no good apart from you.”"
                       },
                       {
                           "reference":  "Psalm 23",
                           "text":  "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures. He leads me beside still waters, He restores my soul. He leads me in paths of righteousness for his name\u0027s sake.\nEven though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.\nYou prepare a table before me in the presence of my enemies; you anoint my head with oil; my cup overflows. Surely goodness and mercy shall follow me all the days of my life, and I shall dwell in the house of the Lord forever."
                       },
                       {
                           "reference":  "Psalm 25:5-8",
                           "text":  "Remember your mercy, O Lord, and your steadfast love, for they have been from of old. Remember not the sins of my youth or my transgressions; according to your steadfast love remember me, for the sake of your goodness, O Lord."
                       },
                       {
                           "reference":  "Psalm 27:13-14",
                           "text":  "I believe that I shall look upon the goodness of the Lord in the land of the living! 14 Wait for the Lord; be strong and let your heart take courage; wait for the Lord!"
                       },
                       {
                           "reference":  "Psalm 31:19-20",
                           "text":  "Oh how great is Your goodness, which You have laid up for those who fear You, which You have prepared for those who trust in You in the presence of the sons of men! You shall hide them in the secret place of Your presence from the plots of man; You shall keep them secretly in a pavilion from the strife of tongues."
                       },
                       {
                           "reference":  "Psalm 33:5",
                           "text":  "He loves righteousness and justice; the earth is full of the goodness of the Lord."
                       },
                       {
                           "reference":  "Psalm 34:8",
                           "text":  "Oh taste and see that the Lord is good! Blessed is the man who takes refuge in him!"
                       },
                       {
                           "reference":  "Psalm 69:16",
                           "text":  "Answer me, O Lord, for your steadfast love is good; according to your abundant mercy, turn to me."
                       },
                       {
                           "reference":  "Psalm 84:11",
                           "text":  "For the Lord God is a sun and shield; the Lord bestows favor and honor. No good thing does he withhold from those who walk uprightly."
                       },
                       {
                           "reference":  "Psalm 100:5",
                           "text":  "For the Lord is good; his steadfast love endures forever, and his faithfulness to all generations."
                       },
                       {
                           "reference":  "Psalm 107",
                           "text":  "Oh give thanks to the Lord, for he is good, for his steadfast love endures forever!\n2 Let the redeemed of the Lord say so, whom he has redeemed from trouble\n3 and gathered in from the lands, from the east and from the west, from the north and from the south.\n4 Some wandered in desert wastes, finding no way to a city to dwell in;\n5 hungry and thirsty, their soul fainted within them.\n6 Then they cried to the Lord in their trouble, and he delivered them from their distress.\n7 He led them by a straight way till they reached a city to dwell in.\n8 Let them thank the Lord for his steadfast love, for his wondrous works to the children of man!\n9 For he satisfies the longing soul, and the hungry soul he fills with good things.\n10 Some sat in darkness and in the shadow of death, prisoners in affliction and in irons,\n11 for they had rebelled against the words of God, and spurned the counsel of the Most High.\n12 So he bowed their hearts down with hard labor; they fell down, with none to help.\n13 Then they cried to the Lord in their trouble, and he delivered them from their distress.\n14 He brought them out of darkness and the shadow of death, and burst their bonds apart.\n15 Let them thank the Lord for his steadfast love, for his wondrous works to the children of man!\n16 For he shatters the doors of bronze and cuts in two the bars of iron.\n17 Some were fools through their sinful ways, and because of their iniquities suffered affliction;\n18 they loathed any kind of food, and they drew near to the gates of death.\n19 Then they cried to the Lord in their trouble, and he delivered them from their distress.\n20 He sent out his word and healed them, and delivered them from their destruction.\n21 Let them thank the Lord for his steadfast love, for his wondrous works to the children of man!\n22 And let them offer sacrifices of thanksgiving, and tell of his deeds in songs of joy!\n23 Some went down to the sea in ships, doing business on the great waters;\n24 they saw the deeds of the Lord, his wondrous works in the deep.\n25 For he commanded and raised the stormy wind, which lifted up the waves of the sea.\n26 They mounted up to heaven; they went down to the depths; their courage melted away in their evil plight;\n27 they reeled and staggered like drunken men and were at their wits\u0027 end.\n28 Then they cried to the Lord in their trouble, and he delivered them from their distress.\n29 He made the storm be still, and the waves of the sea were hushed.\n30 Then they were glad that the waters were quiet, and he brought them to their desired haven.\n31 Let them thank the Lord for his steadfast love, for his wondrous works to the children of man!\n32 Let them extol him in the congregation of the people, and praise him in the assembly of the elders.\n33 He turns rivers into a desert, springs of water into thirsty ground,\n34 a fruitful land into a salty waste, because of the evil of its inhabitants.\n35 He turns a desert into pools of water, a parched land into springs of water.\n36 And there he lets the hungry dwell, and they establish a city to live in;\n37 they sow fields and plant vineyards and get a fruitful yield.\n38 By his blessing they multiply greatly, and he does not let their livestock diminish.\n39 When they are diminished and brought low through oppression, evil, and sorrow,\n40 he pours contempt on princes and makes them wander in trackless wastes;\n41 but he raises up the needy out of affliction and makes their families like flocks.\n42 The upright see it and are glad, and all wickedness shuts its mouth.\n43 Whoever is wise, let him attend to these things; let them consider the steadfast love of the Lord."
                       },
                       {
                           "reference":  "Psalm 119:68",
                           "text":  "You are good and do good; teach me Your statutes."
                       },
                       {
                           "reference":  "Psalm 143:10",
                           "text":  "Teach me to do your will, for you are my God! Let your good Spirit lead me on level ground!"
                       },
                       {
                           "reference":  "Psalm 145:8-9",
                           "text":  "The Lord is gracious and merciful, slow to anger and abounding in steadfast love. The Lord is good to all, and his mercy is over all that he has made."
                       },
                       {
                           "reference":  "Nahum 1:7",
                           "text":  "The Lord is good, a stronghold in the day of trouble; and He knows those who trust in Him."
                       },
                       {
                           "reference":  "Matthew 7:7-11",
                           "text":  "Ask and it will be given to you; seek, and you will find; knock, and it will be opened to you. 8 For everyone who asks receives, and the one who seeks finds, and to the one who knocks it will be opened. 9 Or which one of you, if his son asks him for bread, will give him a stone? 10 Or if he asks for a fish, will give him a serpent? 11 If you then, who are evil, know how to give good gifts to your children, how much more will your Father who is in heaven give good things to those who ask him!"
                       },
                       {
                           "reference":  "Romans 8:28",
                           "text":  "And we know that for those who love God all things work together for good, for those who are called according to his purpose."
                       },
                       {
                           "reference":  "James 1:16",
                           "text":  "Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom there is no variation or shadow due to change."
                       }
                   ]
    },
    {
        "id":  25,
        "number":  25,
        "statement":  "A Vessel of Mercy",
        "declaration":  "I am a Vessel of Mercy",
        "stone":  "Rhodolite Garnet",
        "image":  "Vessel of Mercy - Rhodalite Garnet .png",
        "imagePath":  "assets/gems/gem-25.png",
        "verseCount":  24,
        "verses":  [
                       {
                           "reference":  "Exodus 34:4-6",
                           "text":  "So Moses cut two tablets of stone like the first. And he rose early in the morning and went up on Mount Sinai, as the Lord had commanded him, and took in his hand two tablets of stone. 5 The Lord descended in the cloud and stood with him there, and proclaimed the name of the Lord. 6 The Lord passed before him and proclaimed, “The Lord, the Lord, a God merciful and gracious, slow to anger, and abounding in steadfast love and faithfulness,"
                       },
                       {
                           "reference":  "Lamentations 3:22-24",
                           "text":  "The steadfast love of the Lord never ceases; his mercies never come to an end;\n23 they are new every morning; great is your faithfulness.\n24 “The Lord is my portion,” says my soul,“therefore I will hope in him.”"
                       },
                       {
                           "reference":  "2 Chronicles 30:8-9",
                           "text":  "Do not now be stiff-necked as your fathers were, but yield yourselves to the Lord and come to his sanctuary, which he has consecrated forever, and serve the Lord your God, that his fierce anger may turn away from you. 9 For if you return to the Lord, your brothers and your children will find compassion with their captors and return to this land. For the Lord your God is gracious and merciful and will not turn away his face from you, if you return to him.”"
                       },
                       {
                           "reference":  "Psalm 23:6",
                           "text":  "Surely goodness and mercy shall follow me all the days of my life,\nand I shall dwell in the house of the Lord forever."
                       },
                       {
                           "reference":  "Psalm 51:1-2",
                           "text":  "Have mercy on me, O God, according to your steadfast love; according to your abundant mercy blot out my transgressions.\n2 Wash me thoroughly from my iniquity, and cleanse me from my sin!"
                       },
                       {
                           "reference":  "Psalm 86:15",
                           "text":  "But you, O Lord, are a God merciful and gracious, slow to anger and abounding in steadfast love and faithfulness."
                       },
                       {
                           "reference":  "Psalm 103:8-14",
                           "text":  "The Lord is merciful and gracious, slow to anger and abounding in steadfast love.\n9 He will not always chide, nor will he keep his anger forever.\n10 He does not deal with us according to our sins, nor repay us according to our iniquities.\n11 For as high as the heavens are above the earth, so great is his steadfast love toward those who fear him; 12 as far as the east is from the west, so far does he remove our transgressions from us.\n13 As a father shows compassion to his children, so the Lord shows compassion to those who fear him.\n14 For he knows our frame; he remembers that we are dust."
                       },
                       {
                           "reference":  "Psalm 145:8-9",
                           "text":  "The Lord is gracious and merciful, slow to anger and abounding in steadfast love.\n9 The Lord is good to all, and his mercy is over all that he has made."
                       },
                       {
                           "reference":  "Isaiah 30:18",
                           "text":  "Therefore the Lord waits to be gracious to you, and therefore he exalts himself to show mercy to you.\nFor the Lord is a God of justice; blessed are all those who wait for him."
                       },
                       {
                           "reference":  "Isaiah 55:7",
                           "text":  "“Seek the Lord while he may be found; call upon him while he is near;\n7 let the wicked forsake his way, and the unrighteous man his thoughts;\nlet him return to the Lord, that he may have compassion on him, and to our God, for he will abundantly pardon.\n8 For my thoughts are not your thoughts, neither are your ways my ways, declares the Lord.\n9 For as the heavens are higher than the earth, so are my ways higher than your ways and my thoughts than your thoughts."
                       },
                       {
                           "reference":  "Joel 2:12-14",
                           "text":  "“Yet even now,” declares the Lord, “return to me with all your heart,\nwith fasting, with weeping, and with mourning; 13 and rend your hearts and not your garments.”\nReturn to the Lord your God, for he is gracious and merciful, slow to anger, and abounding in steadfast love; and he relents over disaster.\n14 Who knows whether he will not turn and relent, and leave a blessing behind him, a grain offering and a drink offering for the Lord your God?"
                       },
                       {
                           "reference":  "Jonah 4:2",
                           "text":  "And he prayed to the Lord and said, “O Lord, is not this what I said when I was yet in my country? That is why I made haste to flee to Tarshish; for I knew that you are a gracious God and merciful, slow to anger and abounding in steadfast love, and relenting from disaster."
                       },
                       {
                           "reference":  "Micah 7:18-20",
                           "text":  "Who is a God like you, pardoning iniquity and passing over transgression for the remnant of his inheritance?\nHe does not retain his anger forever, because he delights in steadfast love.\n19 He will again have compassion on us; he will tread our iniquities underfoot.\nYou will cast all our sins into the depths of the sea.\n20 You will show faithfulness to Jacob and steadfast love to Abraham, as you have sworn to our fathers\nfrom the days of old."
                       },
                       {
                           "reference":  "Matthew 5:7",
                           "text":  "“Blessed are the merciful, for they shall receive mercy.”"
                       },
                       {
                           "reference":  "Matthew 9:10-13",
                           "text":  "And as Jesus reclined at table in the house, behold, many tax collectors and sinners came and were reclining with Jesus and his disciples. 11 And when the Pharisees saw this, they said to his disciples, “Why does your teacher eat with tax collectors and sinners?” 12 But when he heard it, he said, “Those who are well have no need of a physician, but those who are sick. 13 Go and learn what this means: ‘I desire mercy, and not sacrifice.’ For I came not to call the righteous, but sinners.”"
                       },
                       {
                           "reference":  "Matthew 23:23",
                           "text":  "“Woe to you, scribes and Pharisees, hypocrites! For you tithe mint and dill and cumin, and have neglected the weightier matters of the law: justice and mercy and faithfulness. These you ought to have done, without neglecting the others. 24 You blind guides, straining out a gnat and swallowing a camel!"
                       },
                       {
                           "reference":  "Luke 6:32-36",
                           "text":  "“If you love those who love you, what benefit is that to you? For even sinners love those who love them. 33 And if you do good to those who do good to you, what benefit is that to you? For even sinners do the same. 34 And if you lend to those from whom you expect to receive, what credit is that to you? Even sinners lend to sinners, to get back the same amount. 35 But love your enemies, and do good, and lend, expecting nothing in return, and your reward will be great, and you will be sons of the Most High, for he is kind to the ungrateful and the evil. 36 Be merciful, even as your Father is merciful."
                       },
                       {
                           "reference":  "Romans 9:15-23",
                           "text":  "What shall we say then? Is there injustice on God\u0027s part? By no means! 15 For he says to Moses, “I will have mercy on whom I have mercy, and I will have compassion on whom I have compassion.” 16 So then it depends not on human will or exertion, but on God, who has mercy. 17 For the Scripture says to Pharaoh, “For this very purpose I have raised you up, that I might show my power in you, and that my name might be proclaimed in all the earth.” 18 So then he has mercy on whomever he wills, and he hardens whomever he wills. 19 You will say to me then, “Why does he still find fault? For who can resist his will?”20 But who are you, O man, to answer back to God? Will what is molded say to its molder, “Why have you made me like this?” 21 Has the potter no right over the clay, to make out of the same lump one vessel for honorable use and another for dishonorable use? 22 What if God, desiring to show his wrath and to make known his power, has endured with much patience vessels of wrath prepared for destruction,23 in order to make known the riches of his glory for vessels of mercy, which he has prepared beforehand for glory."
                       },
                       {
                           "reference":  "Ephesians 2:4-5",
                           "text":  "But God, being rich in mercy, because of the great love with which he loved us, 5 even when we were dead in our trespasses, made us alive together with Christ—by grace you have been saved."
                       },
                       {
                           "reference":  "1 Timothy 1:12-16",
                           "text":  "I thank him who has given me strength, Christ Jesus our Lord, because he judged me faithful, appointing me to his service, 13 though formerly I was a blasphemer, persecutor, and insolent opponent. But I received mercy because I had acted ignorantly in unbelief, 14 and the grace of our Lord overflowed for me with the faith and love that are in Christ Jesus. 15 The saying is trustworthy and deserving of full acceptance, that Christ Jesus came into the world to save sinners, of whom I am the foremost. 16 But I received mercy for this reason, that in me, as the foremost, Jesus Christ might display his perfect patience as an example to those who were to believe in him for eternal life."
                       },
                       {
                           "reference":  "Hebrews 4:14-16",
                           "text":  "Since then we have a great high priest who has passed through the heavens, Jesus, the Son of God, let us hold fast our confession. 15 For we do not have a high priest who is unable to sympathize with our weaknesses, but one who in every respect has been tempted as we are, yet without sin. 16 Let us then with confidence draw near to the throne of grace, that we may receive mercy and find grace to help in time of need."
                       },
                       {
                           "reference":  "Titus 3:4-6",
                           "text":  "But when the goodness and loving kindness of God our Savior appeared, 5 he saved us, not because of works done by us in righteousness, but according to his own mercy, by the washing of regeneration and renewal of the Holy Spirit, 6 whom he poured out on us richly through Jesus Christ our Savior."
                       },
                       {
                           "reference":  "James 2:13",
                           "text":  "For judgment is without mercy to one who has shown no mercy. Mercy triumphs over judgment."
                       },
                       {
                           "reference":  "1 Peter 1:3",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ! According to his great mercy, he has caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead."
                       }
                   ]
    },
    {
        "id":  26,
        "number":  26,
        "statement":  "Given Peace",
        "declaration":  "I am given Peace",
        "stone":  "Olive Quartz",
        "image":  "Given Peace - Olive Quartz .png",
        "imagePath":  "assets/gems/gem-26.png",
        "verseCount":  18,
        "verses":  [
                       {
                           "reference":  "Psalm 4:8",
                           "text":  "In peace I will both lie down and sleep; for you alone, O Lord, make me dwell in safety."
                       },
                       {
                           "reference":  "Psalm 29:11",
                           "text":  "May the Lord give strength to his people! May the Lord bless his people with peace!"
                       },
                       {
                           "reference":  "Proverbs 16:7",
                           "text":  "When a man\u0027s ways please the Lord, he makes even his enemies to be at peace with him."
                       },
                       {
                           "reference":  "Isaiah 26:3",
                           "text":  "You keep him in perfect peace whose mind is stayed on you, because he trusts in you."
                       },
                       {
                           "reference":  "Isaiah 53:5",
                           "text":  "But he was pierced for our transgressions; he was crushed for our iniquities;\nupon him was the chastisement that brought us peace, and with his wounds we are healed."
                       },
                       {
                           "reference":  "Isaiah 54:10",
                           "text":  "For the mountains may depart and the hills be removed, but my steadfast love shall not depart from you, and my covenant of peace shall not be removed,” says the Lord, who has compassion on you."
                       },
                       {
                           "reference":  "John 14:27",
                           "text":  "Peace I leave with you; my peace I give to you. Not as the world gives do I give to you. Let not your hearts be troubled, neither let them be afraid."
                       },
                       {
                           "reference":  "John 16:33",
                           "text":  "I have said these things to you, that in me you may have peace. In the world you will have tribulation. But take heart; I have overcome the world.”"
                       },
                       {
                           "reference":  "Romans 5:1",
                           "text":  "Therefore, since we have been justified by faith, we have peace with God through our Lord Jesus Christ."
                       },
                       {
                           "reference":  "Romans 8:6",
                           "text":  "For to set the mind on the flesh is death, but to set the mind on the Spirit is life and peace."
                       },
                       {
                           "reference":  "Romans 15:13",
                           "text":  "May the God of hope fill you with all joy and peace in believing, so that by the power of the Holy Spirit you may abound in hope."
                       },
                       {
                           "reference":  "Romans 16:20",
                           "text":  "The God of peace will soon crush Satan under your feet. The grace of our Lord Jesus Christ be with you."
                       },
                       {
                           "reference":  "1 Corinthians 14:33",
                           "text":  "The God of peace will soon crush Satan under your feet. The grace of our Lord Jesus Christ be with you."
                       },
                       {
                           "reference":  "Ephesians 2:14-17",
                           "text":  "For he himself is our peace, who has made us both one and has broken down in his flesh the dividing wall of hostility 15 by abolishing the law of commandments expressed in ordinances, that he might create in himself one new man in place of the two, so making peace, 16 and might reconcile us both to God in one body through the cross, thereby killing the hostility. 17 And he came and preached peace to you who were far off and peace to those who were near."
                       },
                       {
                           "reference":  "Philippians 4:4-7",
                           "text":  "Rejoice in the Lord always; again I will say, rejoice. 5 Let your reasonableness be known to everyone. The Lord is at hand; 6 do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. 7 And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus."
                       },
                       {
                           "reference":  "2 Thessalonians 3:16",
                           "text":  "Now may the Lord of peace himself give you peace at all times in every way. The Lord be with you all."
                       },
                       {
                           "reference":  "Hebrews 12:11",
                           "text":  "For the moment all discipline seems painful rather than pleasant, but later it yields the peaceful fruit of righteousness to those who have been trained by it."
                       },
                       {
                           "reference":  "Hebrews 13:20-21",
                           "text":  "Now may the God of peace who brought again from the dead our Lord Jesus, the great shepherd of the sheep, by the blood of the eternal covenant,21 equip you with everything good that you may do his will, working in us that which is pleasing in his sight, through Jesus Christ, to whom be glory forever and ever. Amen."
                       }
                   ]
    },
    {
        "id":  27,
        "number":  27,
        "statement":  "Given Rest",
        "declaration":  "I am given Rest",
        "stone":  "Sky Blue Topaz",
        "image":  "Given Rest - Sky blue topaz.jpeg",
        "imagePath":  "assets/gems/gem-27.jpeg",
        "verseCount":  9,
        "verses":  [
                       {
                           "reference":  "Exodus 20:8-11",
                           "text":  "“Remember the Sabbath day, to keep it holy. 9 Six days you shall labor, and do all your work,10 but the seventh day is a Sabbath to the Lord your God. On it you shall not do any work, you, or your son, or your daughter, your male servant, or your female servant, or your livestock, or the sojourner who is within your gates. 11 For in six days the Lord made the heavens and the earth, the sea, and all that is in them, and rested on the seventh day. Therefore the Lord blessed the Sabbath day and made it holy."
                       },
                       {
                           "reference":  "Exodus 23:12",
                           "text":  "“Six days you shall do your work, but on the seventh day you shall rest; that your ox and your donkey may have rest, and the son of your servant woman, and the alien, may be refreshed."
                       },
                       {
                           "reference":  "Exodus 33:14",
                           "text":  "And God said, “My presence will go with you, and I will give you rest.”"
                       },
                       {
                           "reference":  "Psalm 23:1-3",
                           "text":  "The Lord is my shepherd; I shall not want.\n2 He makes me lie down in green pastures.\nHe leads me beside still waters.\n3 He restores my soul.\nHe leads me in paths of righteousness for his name\u0027s sake."
                       },
                       {
                           "reference":  "Psalm 116:7-9",
                           "text":  "Return, O my soul, to your rest; for the Lord has dealt bountifully with you.\n8 For you have delivered my soul from death, my eyes from tears, my feet from stumbling;\n9 I will walk before the Lord in the land of the living."
                       },
                       {
                           "reference":  "Isaiah 30:15",
                           "text":  "For thus said the Lord God, the Holy One of Israel, “In returning and rest you shall be saved; in quietness and in trust shall be your strength…”"
                       },
                       {
                           "reference":  "Matthew 11:28-30",
                           "text":  "Come to me, all who labor and are heavy laden, and I will give you rest. 29 Take my yoke upon you, and learn from me, for I am gentle and lowly in heart, and you will find rest for your souls. 30 For my yoke is easy, and my burden is light."
                       },
                       {
                           "reference":  "Mark 6:30-32",
                           "text":  "The apostles returned to Jesus and told him all that they had done and taught. 31 And he said to them, “Come away by yourselves to a desolate place and rest a while.” For many were coming and going, and they had no leisure even to eat. 32 And they went away in the boat to a desolate place by themselves."
                       },
                       {
                           "reference":  "Acts 3:19-21",
                           "text":  "Repent therefore, and turn back, that your sins may be blotted out, 20 that times of refreshing may come from the presence of the Lord, and that he may send the Christ appointed for you, Jesus,21 whom heaven must receive until the time for restoring all the things about which God spoke by the mouth of his holy prophets long ago."
                       }
                   ]
    },
    {
        "id":  28,
        "number":  28,
        "statement":  "Comforted",
        "declaration":  "I am Comforted",
        "stone":  "Rose Quartz",
        "image":  "Comforted - Rose Quartz.png",
        "imagePath":  "assets/gems/gem-28.png",
        "verseCount":  15,
        "verses":  [
                       {
                           "reference":  "Psalm 23",
                           "text":  "The Lord is my shepherd; I shall not want.\n2 He makes me lie down in green pastures.\nHe leads me beside still waters.\n3 He restores my soul.\nHe leads me in paths of righteousness for his name\u0027s sake.\n4 Even though I walk through the valley of the shadow of death,\nI will fear no evil, for you are with me;\nyour rod and your staff, they comfort me.\n5 You prepare a table before me in the presence of my enemies;\nyou anoint my head with oil; my cup overflows.\n6 Surely goodness and mercy shall follow me all the days of my life,\nand I shall dwell in the house of the Lord forever."
                       },
                       {
                           "reference":  "Psalm 34:15-19",
                           "text":  "The eyes of the Lord are toward the righteous and his ears toward their cry.\n16 The face of the Lord is against those who do evil, to cut off the memory of them from the earth.\n17 When the righteous cry for help, the Lord hears and delivers them out of all their troubles.\n18 The Lord is near to the brokenhearted and saves the crushed in spirit.\n19 Many are the afflictions of the righteous, but the Lord delivers him out of them all."
                       },
                       {
                           "reference":  "Psalm 119:49-50",
                           "text":  "Remember your word to your servant, in which you have made me hope.\n50 This is my comfort in my affliction, that your promise gives me life."
                       },
                       {
                           "reference":  "Psalm 119:76",
                           "text":  "Let your steadfast love comfort me according to your promise to your servant."
                       },
                       {
                           "reference":  "Isaiah 40:1-5",
                           "text":  "Comfort, comfort my people, says your God.\n2 Speak tenderly to Jerusalem, and cry to her that her warfare is ended,\nthat her iniquity is pardoned,\nthat she has received from the Lord\u0027s hand double for all her sins.\n3 A voice cries:\n“In the wilderness prepare the way of the Lord;\nmake straight in the desert a highway for our God.\n4 Every valley shall be lifted up, and every mountain and hill be made low;\nthe uneven ground shall become level, and the rough places a plain.\n5 And the glory of the Lord shall be revealed,\nand all flesh shall see it together, for the mouth of the Lord has spoken.”"
                       },
                       {
                           "reference":  "Isaiah 49:13-18",
                           "text":  "Sing for joy, O heavens, and exult, O earth;\nbreak forth, O mountains, into singing!\nFor the Lord has comforted his people\nand will have compassion on his afflicted.\n14 But Zion said, “The Lord has forsaken me; my Lord has forgotten me.”\n15 “Can a woman forget her nursing child,\nthat she should have no compassion on the son of her womb?\nEven these may forget, yet I will not forget you.\n16 Behold, I have engraved you on the palms of my hands;\nyour walls are continually before me.\n17 Your builders make haste; your destroyers and those who laid you waste go out from you.\n18 Lift up your eyes around and see; they all gather, they come to you.\nAs I live, declares the Lord, you shall put them all on as an ornament;\nyou shall bind them on as a bride does."
                       },
                       {
                           "reference":  "Isaiah 51:3",
                           "text":  "For the Lord comforts Zion; he comforts all her waste places\nand makes her wilderness like Eden, her desert like the garden of the Lord;\njoy and gladness will be found in her, thanksgiving and the voice of song."
                       },
                       {
                           "reference":  "Isaiah 51:12",
                           "text":  "“I, I am he who comforts you;\nwho are you that you are afraid of man who dies,\nof the son of man who is made like grass,"
                       },
                       {
                           "reference":  "Nahum 1:7",
                           "text":  "The Lord is good, a stronghold in the day of trouble;\nhe knows those who take refuge in him."
                       },
                       {
                           "reference":  "Matthew 5:4",
                           "text":  "“Blessed are those who mourn, for they shall be comforted."
                       },
                       {
                           "reference":  "2 Corinthians 1:3-10",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ, the Father of mercies and God of all comfort, 4 who comforts us in all our affliction, so that we may be able to comfort those who are in any affliction, with the comfort with which we ourselves are comforted by God. 5 For as we share abundantly in Christ\u0027s sufferings, so through Christ we share abundantly in comfort too. 6 If we are afflicted, it is for your comfort and salvation; and if we are comforted, it is for your comfort, which you experience when you patiently endure the same sufferings that we suffer. 7 Our hope for you is unshaken, for we know that as you share in our sufferings, you will also share in our comfort. 8 For we do not want you to be unaware, brothers, of the affliction we experienced in Asia. For we were so utterly burdened beyond our strength that we despaired of life itself. 9 Indeed, we felt that we had received the sentence of death. But that was to make us rely not on ourselves but on God who raises the dead. 10 He delivered us from such a deadly peril, and he will deliver us. On him we have set our hope that he will deliver us again."
                       },
                       {
                           "reference":  "2 Corinthians 7:5-7",
                           "text":  "For even when we came into Macedonia, our bodies had no rest, but we were afflicted at every turn—fighting without and fear within. 6 But God, who comforts the downcast, comforted us by the coming of Titus, 7 and not only by his coming but also by the comfort with which he was comforted by you, as he told us of your longing, your mourning, your zeal for me, so that I rejoiced still more."
                       },
                       {
                           "reference":  "2 Thessalonians 2:16-17",
                           "text":  "Now may our Lord Jesus Christ himself, and God our Father, who loved us and gave us eternal comfort and good hope through grace, 17 comfort your hearts and establish them in every good work and word."
                       },
                       {
                           "reference":  "1 Peter 5:6-11",
                           "text":  "Humble yourselves, therefore, under the mighty hand of God so that at the proper time he may exalt you, 7 casting all your anxieties on him, because he cares for you.8 Be sober-minded; be watchful. Your adversary the devil prowls around like a roaring lion, seeking someone to devour. 9 Resist him, firm in your faith, knowing that the same kinds of suffering are being experienced by your brotherhood throughout the world. 10 And after you have suffered a little while, the God of all grace, who has called you to his eternal glory in Christ, will himself restore, confirm, strengthen, and establish you. 11 To him be the dominion forever and ever. Amen."
                       },
                       {
                           "reference":  "Revelation 21:3-5",
                           "text":  "And I heard a loud voice from the throne saying, “Behold, the dwelling place of God is with man. He will dwell with them, and they will be his people, and God himself will be with them as their God. 4 He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away.” 5 And he who was seated on the throne said, “Behold, I am making all things new.”"
                       }
                   ]
    },
    {
        "id":  29,
        "number":  29,
        "statement":  "Eternally Secure",
        "declaration":  "I am Eternally Secure",
        "stone":  "Emerald",
        "image":  "Eternally Secure - Emerald .png",
        "imagePath":  "assets/gems/gem-29.png",
        "verseCount":  37,
        "verses":  [
                       {
                           "reference":  "Matthew 10:37-39",
                           "text":  "Whoever loves father or mother more than me is not worthy of me, and whoever loves son or daughter more than me is not worthy of me. 38 And whoever does not take his cross and follow me is not worthy of me. 39 Whoever finds his life will lose it, and whoever loses his life for my sake will find it."
                       },
                       {
                           "reference":  "Mark 10:29-30",
                           "text":  "Jesus said, “Truly, I say to you, there is no one who has left house or brothers or sisters or mother or father or children or lands, for my sake and for the gospel, 30 who will not receive a hundredfold now in this time, houses and brothers and sisters and mothers and children and lands, with persecutions, and in the age to come eternal life."
                       },
                       {
                           "reference":  "John 3:16",
                           "text":  "“For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life."
                       },
                       {
                           "reference":  "John 3:36",
                           "text":  "Whoever believes in the Son has eternal life; whoever does not obey the Son shall not see life, but the wrath of God remains on him."
                       },
                       {
                           "reference":  "John 5:21-24",
                           "text":  "For as the Father raises the dead and gives them life, so also the Son gives life to whom he will. 22 For the Father judges no one, but has given all judgment to the Son, 23 that all may honor the Son, just as they honor the Father. Whoever does not honor the Son does not honor the Father who sent him. 24 Truly, truly, I say to you, whoever hears my word and believes him who sent me has eternal life. He does not come into judgment but has passed from death to life."
                       },
                       {
                           "reference":  "John 6:37-40",
                           "text":  "All that the Father gives me will come to me, and whoever comes to me I will never cast out.38 For I have come down from heaven, not to do my own will but the will of him who sent me. 39 And this is the will of him who sent me, that I should lose nothing of all that he has given me, but raise it up on the last day. 40 For this is the will of my Father, that everyone who looks on the Son and believes in him should have eternal life, and I will raise him up on the last day.”"
                       },
                       {
                           "reference":  "John 6:47-51",
                           "text":  "Truly, truly, I say to you, whoever believes has eternal life. 48 I am the bread of life. 49 Your fathers ate the manna in the wilderness, and they died. 50 This is the bread that comes down from heaven, so that one may eat of it and not die. 51 I am the living bread that came down from heaven. If anyone eats of this bread, he will live forever. And the bread that I will give for the life of the world is my flesh.”"
                       },
                       {
                           "reference":  "John 10:27-30",
                           "text":  "My sheep hear my voice, and I know them, and they follow me. 28 I give them eternal life, and they will never perish, and no one will snatch them out of my hand. 29 My Father, who has given them to me, is greater than all, and no one is able to snatch them out of the Father\u0027s hand. 30 I and the Father are one.”"
                       },
                       {
                           "reference":  "John 11:25-26",
                           "text":  "Jesus said to her, “I am the resurrection and the life. Whoever believes in me, though he die, yet shall he live, and everyone who lives and believes in me shall never die. Do you believe this?”"
                       },
                       {
                           "reference":  "John 17:1-5",
                           "text":  "When Jesus had spoken these words, he lifted up his eyes to heaven, and said, “Father, the hour has come; glorify your Son that the Son may glorify you, 2 since you have given him authority over all flesh, to give eternal life to all whom you have given him. 3 And this is eternal life, that they know you, the only true God, and Jesus Christ whom you have sent."
                       },
                       {
                           "reference":  "Acts 13:47-48",
                           "text":  "For so the Lord has commanded us, saying,\n“‘I have made you a light for the Gentiles, that you may bring salvation to the ends of the earth.’”\n48 And when the Gentiles heard this, they began rejoicing and glorifying the word of the Lord, and as many as were appointed to eternal life believed."
                       },
                       {
                           "reference":  "Romans 2:6-11",
                           "text":  "He will render to each one according to his works: 7 to those who by patience in well-doing seek for glory and honor and immortality, he will give eternal life; 8 but for those who are self-seeking and do not obey the truth, but obey unrighteousness, there will be wrath and fury.9 There will be tribulation and distress for every human being who does evil, the Jew first and also the Greek,10 but glory and honor and peace for everyone who does good, the Jew first and also the Greek. 11 For God shows no partiality."
                       },
                       {
                           "reference":  "Romans 5:20-21",
                           "text":  "Now the law came in to increase the trespass, but where sin increased, grace abounded all the more, 21 so that, as sin reigned in death, grace also might reign through righteousness leading to eternal life through Jesus Christ our Lord."
                       },
                       {
                           "reference":  "Romans 6:22-23",
                           "text":  "But now that you have been set free from sin and have become slaves of God, the fruit you get leads to sanctification and its end, eternal life. 23 For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord. 23 For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "Romans 8:28-31",
                           "text":  "And we know that for those who love God all things work together for good, for those who are called according to his purpose. 29 For those whom he foreknew he also predestined to be conformed to the image of his Son, in order that he might be the firstborn among many brothers. 30 And those whom he predestined he also called, and those whom he called he also justified, and those whom he justified he also glorified."
                       },
                       {
                           "reference":  "Romans 8:38-39",
                           "text":  "For I am sure that neither death nor life, nor angels nor rulers, nor things present nor things to come, nor powers, 39 nor height nor depth, nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "Romans 11:29",
                           "text":  "For the gifts and the calling of God are irrevocable."
                       },
                       {
                           "reference":  "2 Corinthians 4:16-18",
                           "text":  "So we do not lose heart. Though our outer self is wasting away, our inner self is being renewed day by day.17 For this light momentary affliction is preparing for us an eternal weight of glory beyond all comparison, 18 as we look not to the things that are seen but to the things that are unseen. For the things that are seen are transient, but the things that are unseen are eternal."
                       },
                       {
                           "reference":  "2 Corinthians 5:1-10",
                           "text":  "For we know that if the tent that is our earthly home is destroyed, we have a building from God, a house not made with hands, eternal in the heavens. 2 For in this tent we groan, longing to put on our heavenly dwelling, 3 if indeed by putting it on we may not be found naked. 4 For while we are still in this tent, we groan, being burdened—not that we would be unclothed, but that we would be further clothed, so that what is mortal may be swallowed up by life. 5 He who has prepared us for this very thing is God, who has given us the Spirit as a guarantee. 6 So we are always of good courage. We know that while we are at home in the body we are away from the Lord, 7 for we walk by faith, not by sight. 8 Yes, we are of good courage, and we would rather be away from the body and at home with the Lord. 9 So whether we are at home or away, we make it our aim to please him. 10 For we must all appear before the judgment seat of Christ, so that each one may receive what is due for what he has done in the body, whether good or evil."
                       },
                       {
                           "reference":  "Galatians 6:8",
                           "text":  "For the one who sows to his own flesh will from the flesh reap corruption, but the one who sows to the Spirit will from the Spirit reap eternal life."
                       },
                       {
                           "reference":  "Ephesians 1:13-14",
                           "text":  "In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit, 14 who is the guarantee of our inheritance until we acquire possession of it, to the praise of his glory."
                       },
                       {
                           "reference":  "Ephesians 6:24",
                           "text":  "Grace be with all who love our Lord Jesus Christ with love incorruptible."
                       },
                       {
                           "reference":  "Philippians 3:20-21",
                           "text":  "But our citizenship is in heaven, and from it we await a Savior, the Lord Jesus Christ, 21 who will transform our lowly body to be like his glorious body, by the power that enables him even to subject all things to himself."
                       },
                       {
                           "reference":  "1 Thessalonians 5:23-24",
                           "text":  "Now may the God of peace himself sanctify you completely, and may your whole spirit and soul and body be kept blameless at the coming of our Lord Jesus Christ. He who calls you is faithful; he will surely do it."
                       },
                       {
                           "reference":  "1 Timothy 6:12",
                           "text":  "Fight the good fight of the faith. Take hold of the eternal life to which you were called and about which you made the good confession in the presence of many witnesses."
                       },
                       {
                           "reference":  "2 Timothy 2:8-13",
                           "text":  "Remember Jesus Christ, risen from the dead, the offspring of David, as preached in my gospel, 9 for which I am suffering, bound with chains as a criminal. But the word of God is not bound! 10 Therefore I endure everything for the sake of the elect, that they also may obtain the salvation that is in Christ Jesus with eternal glory. 11 The saying is trustworthy, for: If we have died with him, we will also live with him; 12 if we endure, we will also reign with him; if we deny him, he also will deny us; 13 if we are faithless, he remains faithful— for he cannot deny himself."
                       },
                       {
                           "reference":  "2 Timothy 4:18",
                           "text":  "The Lord will rescue me from every evil deed and bring me safely into his heavenly kingdom. To him be the glory forever and ever. Amen."
                       },
                       {
                           "reference":  "Titus 1:1-3",
                           "text":  "Paul, a servant of God and an apostle of Jesus Christ, for the sake of the faith of God\u0027s elect and their knowledge of the truth, which accords with godliness, 2 in hope of eternal life, which God, who never lies, promised before the ages began 3 and at the proper time manifested in his word through the preaching with which I have been entrusted by the command of God our Savior."
                       },
                       {
                           "reference":  "1 Peter 1:3-5",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ! According to his great mercy, he has caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead, 4 to an inheritance that is imperishable, undefiled, and unfading, kept in heaven for you, 5 who by God\u0027s power are being guarded through faith for a salvation ready to be revealed in the last time."
                       },
                       {
                           "reference":  "1 John 2:15-17",
                           "text":  "Do not love the world or the things in the world. If anyone loves the world, the love of the Father is not in him. 16 For all that is in the world—the desires of the flesh and the desires of the eyes and pride of life —is not from the Father but is from the world. 17 And the world is passing away along with its desires, but whoever does the will of God abides forever."
                       },
                       {
                           "reference":  "1 John 5:11-13, 20",
                           "text":  "And this is the testimony, that God gave us eternal life, and this life is in his Son. 12 Whoever has the Son has life; whoever does not have the Son of God does not have life. 13 I write these things to you who believe in the name of the Son of God, that you may know that you have eternal life."
                       },
                       {
                           "reference":  "1 John 5:20",
                           "text":  "And we know that the Son of God has come and has given us understanding, so that we may know him who is true; and we are in him who is true, in his Son Jesus Christ. He is the true God and eternal life."
                       },
                       {
                           "reference":  "Hebrews 5:9",
                           "text":  "And being made perfect, he became the source of eternal salvation to all who obey him."
                       },
                       {
                           "reference":  "Hebrews 9:12-15",
                           "text":  "he entered once for all into the holy places, not by means of the blood of goats and calves but by means of his own blood, thus securing an eternal redemption. 13 For if the blood of goats and bulls, and the sprinkling of defiled persons with the ashes of a heifer, sanctify for the purification of the flesh, 14 how much more will the blood of Christ, who through the eternal Spirit offered himself without blemish to God, purify our conscience from dead works to serve the living God."
                       },
                       {
                           "reference":  "1 Peter 1:4-5",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ! According to his great mercy, he has caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead, 4 to an inheritance that is imperishable, undefiled, and unfading, kept in heaven for you, 5 who by God\u0027s power are being guarded through faith for a salvation ready to be revealed in the last time."
                       },
                       {
                           "reference":  "Jude 1:24-25",
                           "text":  "Now to him who is able to keep you from stumbling and to present you blameless before the presence of his glory with great joy, 25 to the only God, our Savior, through Jesus Christ our Lord, be glory, majesty, dominion, and authority, before all time and now and forever. Amen."
                       },
                       {
                           "reference":  "Revelation 21:1-4",
                           "text":  "Then I saw a new heaven and a new earth, for the first heaven and the first earth had passed away, and the sea was no more. 2 And I saw the holy city, new Jerusalem, coming down out of heaven from God, prepared as a bride adorned for her husband. 3 And I heard a loud voice from the throne saying, “Behold, the dwelling place of God is with man. He will dwell with them, and they will be his people, and God himself will be with them as their God. 4 He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away.”"
                       }
                   ]
    },
    {
        "id":  30,
        "number":  30,
        "statement":  "Known \u0026 Seen by God",
        "declaration":  "I am Known \u0026 Seen by God",
        "stone":  "Grandidierite",
        "image":  "Known \u0026 Seen by God - Grandidierite.jpg",
        "imagePath":  "assets/gems/gem-30.jpg",
        "verseCount":  15,
        "verses":  [
                       {
                           "reference":  "Psalm 33:18-19",
                           "text":  "Behold, the eye of the Lord is on those who fear him, on those who hope in his steadfast love,\n19 that he may deliver their soul from death and keep them alive in famine."
                       },
                       {
                           "reference":  "Psalm 34:15-18",
                           "text":  "The eyes of the Lord are toward the righteous and his ears toward their cry.\n16 The face of the Lord is against those who do evil, to cut off the memory of them from the earth.\n17 When the righteous cry for help, the Lord hears and delivers them out of all their troubles.\n18 The Lord is near to the brokenhearted and saves the crushed in spirit."
                       },
                       {
                           "reference":  "Psalm 91:14-16",
                           "text":  "“Because he holds fast to me in love, I will deliver him; I will protect him, because he knows my name.\n15 When he calls to me, I will answer him; I will be with him in trouble; I will rescue him and honor him.\n16 With long life I will satisfy him and show him my salvation.”"
                       },
                       {
                           "reference":  "2 Chronicles 16:9",
                           "text":  "For the eyes of the Lord run to and fro throughout the whole earth, to give strong support to those whose heart is blameless toward him."
                       },
                       {
                           "reference":  "Psalm 139",
                           "text":  "O Lord, you have searched me and known me!\n2 You know when I sit down and when I rise up; you discern my thoughts from afar.\n3 You search out my path and my lying down and are acquainted with all my ways.\n4 Even before a word is on my tongue, behold, O Lord, you know it altogether.\n5 You hem me in, behind and before, and lay your hand upon me.\n6 Such knowledge is too wonderful for me; it is high; I cannot attain it.\n7 Where shall I go from your Spirit? Or where shall I flee from your presence?\n8 If I ascend to heaven, you are there! If I make my bed in Sheol, you are there!\n9 If I take the wings of the morning and dwell in the uttermost parts of the sea,\n10 even there your hand shall lead me, and your right hand shall hold me.\n11 If I say, “Surely the darkness shall cover me, and the light about me be night,”\n12 even the darkness is not dark to you; the night is bright as the day, for darkness is as light with you.\n13 For you formed my inward parts; you knitted me together in my mother\u0027s womb.\n14 I praise you, for I am fearfully and wonderfully made.\nWonderful are your works; my soul knows it very well.\n15 My frame was not hidden from you, when I was being made in secret, intricately woven in the depths of the earth.\n16 Your eyes saw my unformed substance; in your book were written, every one of them,\nthe days that were formed for me, when as yet there was none of them.\n17 How precious to me are your thoughts, O God! How vast is the sum of them!\n18 If I would count them, they are more than the sand. I awake, and I am still with you.\n19 Oh that you would slay the wicked, O God! O men of blood, depart from me!\n20 They speak against you with malicious intent; your enemies take your name in vain.\n21 Do I not hate those who hate you, O Lord? And do I not loathe those who rise up against you?\n22 I hate them with complete hatred; I count them my enemies.\n23 Search me, O God, and know my heart! Try me and know my thoughts!\n24 And see if there be any grievous way in me, and lead me in the way everlasting!"
                       },
                       {
                           "reference":  "Jeremiah 12:3",
                           "text":  "But you, O Lord, know me; you see me, and test my heart toward you."
                       },
                       {
                           "reference":  "Jeremiah 17:10",
                           "text":  "“I the Lord search the heart and test the mind,\nto give every man according to his ways, according to the fruit of his deeds.”"
                       },
                       {
                           "reference":  "Nahum 1:7",
                           "text":  "The Lord is good, a stronghold in the day of trouble; he knows those who take refuge in him."
                       },
                       {
                           "reference":  "Luke 12:6-7",
                           "text":  "Are not five sparrows sold for two pennies? And not one of them is forgotten before God. 7 Why, even the hairs of your head are all numbered. Fear not; you are of more value than many sparrows."
                       },
                       {
                           "reference":  "John 10:14-15",
                           "text":  "I am the good shepherd. I know my own and my own know me, 15 just as the Father knows me and I know the Father; and I lay down my life for the sheep."
                       },
                       {
                           "reference":  "John 10:27-29",
                           "text":  "My sheep hear my voice, and I know them, and they follow me. 28 I give them eternal life, and they will never perish, and no one will snatch them out of my hand. 29 My Father, who has given them to me, is greater than all, and no one is able to snatch them out of the Father\u0027s hand."
                       },
                       {
                           "reference":  "1 Corinthians 8:3",
                           "text":  "But if anyone loves God, he is known by God."
                       },
                       {
                           "reference":  "Galatians 4:8-9",
                           "text":  "Formerly, when you did not know God, you were enslaved to those that by nature are not gods. 9 But now that you have come to know God, or rather to be known by God, how can you turn back again to the weak and worthless elementary principles of the world, whose slaves you want to be once more?"
                       },
                       {
                           "reference":  "2 Timothy 2:19",
                           "text":  "But God\u0027s firm foundation stands, bearing this seal: “The Lord knows those who are his,” and, “Let everyone who names the name of the Lord depart from iniquity.”"
                       },
                       {
                           "reference":  "1 Peter 3:12",
                           "text":  "For the eyes of the Lord are on the righteous, and his ears are open to their prayer. But the face of the Lord is against those who do evil.”"
                       }
                   ]
    },
    {
        "id":  31,
        "number":  31,
        "statement":  "Beloved",
        "declaration":  "I am Beloved",
        "stone":  "Black Pearl",
        "image":  "Beloved - Black Pearl.png",
        "imagePath":  "assets/gems/gem-31.png",
        "verseCount":  18,
        "verses":  [
                       {
                           "reference":  "Psalm 86:5",
                           "text":  "For you, O Lord, are good and forgiving, abounding in steadfast love to all who call upon you."
                       },
                       {
                           "reference":  "Psalm 117",
                           "text":  "Praise the Lord, all nations! Extol him, all peoples! 2 For great is his steadfast love toward us, and the faithfulness of the Lord endures forever. Praise the Lord!"
                       },
                       {
                           "reference":  "Psalm 145:8-9",
                           "text":  "The Lord is gracious and merciful, slow to anger and abounding in steadfast love. 9 The Lord is good to all, and his mercy is over all that he has made."
                       },
                       {
                           "reference":  "Song of Solomon 2:4",
                           "text":  "He brought me to the banqueting house, and his banner over me was love."
                       },
                       {
                           "reference":  "Isaiah 40:11",
                           "text":  "He will tend his flock like a shepherd; he will gather the lambs in his arms; he will carry them in his bosom and gently lead those that are with young."
                       },
                       {
                           "reference":  "Isaiah 62:5",
                           "text":  "For as a young man marries a young woman, so shall your sons marry you, and as the bridegroom rejoices over the bride, so shall your God rejoice over you."
                       },
                       {
                           "reference":  "Jeremiah 31:3",
                           "text":  "When Israel sought for rest, the Lord appeared to him from far away. I have loved you with an everlasting love; therefore, I have continued my faithfulness to you."
                       },
                       {
                           "reference":  "Hosea 14:4",
                           "text":  "I will heal their apostasy; I will love them freely, for my anger has turned from them."
                       },
                       {
                           "reference":  "Zephaniah 3:17",
                           "text":  "The Lord your God is in your midst, a mighty one who will save; he will rejoice over you with gladness; he will quiet you by his love; he will exult over you with loud singing."
                       },
                       {
                           "reference":  "John 14:18- 24",
                           "text":  "“I will not leave you as orphans; I will come to you. 19 Yet a little while and the world will see me no more, but you will see me. Because I live, you also will live. 20 In that day you will know that I am in my Father, and you in me, and I in you. 21 Whoever has my commandments and keeps them, he it is who loves me. And he who loves me will be loved by my Father, and I will love him and manifest myself to him.” 22 Judas (not Iscariot) said to him, “Lord, how is it that you will manifest yourself to us, and not to the world?” 23 Jesus answered him, “If anyone loves me, he will keep my word, and my Father will love him, and we will come to him and make our home with him. 24 Whoever does not love me does not keep my words. And the word that you hear is not mine but the Father\u0027s who sent me."
                       },
                       {
                           "reference":  "John 15:9",
                           "text":  "As the Father has loved me, so have I loved you. Abide in my love. 10 If you keep my commandments, you will abide in my love, just as I have kept my Father\u0027s commandments and abide in his love. 11 These things I have spoken to you, that my joy may be in you, and that your joy may be full. 12 “This is my commandment, that you love one another as I have loved you. 13 Greater love has no one than this, that someone lay down his life for his friends."
                       },
                       {
                           "reference":  "Romans 5:8",
                           "text":  "But God shows his love for us in that while we were still sinners, Christ died for us."
                       },
                       {
                           "reference":  "Romans 8:31-39",
                           "text":  "What then shall we say to these things? If God is for us, who can be against us? 32 He who did not spare his own Son but gave him up for us all, how will he not also with him graciously give us all things? 33 Who shall bring any charge against God\u0027s elect? It is God who justifies. 34 Who is to condemn? Christ Jesus is the one who died—more than that, who was raised—who is at the right hand of God, who indeed is interceding for us. 35 Who shall separate us from the love of Christ? Shall tribulation, or distress, or persecution, or famine, or nakedness, or danger, or sword?36 As it is written,\n“For your sake we are being killed all the day long;\nwe are regarded as sheep to be slaughtered.”\n37 No, in all these things we are more than conquerors through him who loved us. 38 For I am sure that neither death nor life, nor angels nor rulers, nor things present nor things to come, nor powers, 39 nor height nor depth, nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "1 Corinthians 13:1-13",
                           "text":  "If I speak in the tongues of men and of angels, but have not love, I am a noisy gong or a clanging cymbal. 2 And if I have prophetic powers, and understand all mysteries and all knowledge, and if I have all faith, so as to remove mountains, but have not love, I am nothing. 3 If I give away all I have, and if I deliver up my body to be burned, but have not love, I gain nothing. 4 Love is patient and kind; love does not envy or boast; it is not arrogant 5 or rude. It does not insist on its own way; it is not irritable or resentful; 6 it does not rejoice at wrongdoing but rejoices with the truth. 7 Love bears all things, believes all things, hopes all things, endures all things. 8 Love never ends. As for prophecies, they will pass away; as for tongues, they will cease; as for knowledge, it will pass away. 9 For we know in part and we prophesy in part, 10 but when the perfect comes, the partial will pass away.11 When I was a child, I spoke like a child, I thought like a child, I reasoned like a child. When I became a man, I gave up childish ways. 12 For now we see in a mirror dimly but then face to face. Now I know in part; then I shall know fully, even as I have been fully known. 13 So now faith, hope, and love abide, these three; but the greatest of these is love."
                       },
                       {
                           "reference":  "Ephesians 3:14-19",
                           "text":  "For this reason I bow my knees before the Father, 15 from whom every family in heaven and on earth is named,16 that according to the riches of his glory he may grant you to be strengthened with power through his Spirit in your inner being, 17 so that Christ may dwell in your hearts through faith—that you, being rooted and grounded in love,18 may have strength to comprehend with all the saints what is the breadth and length and height and depth, 19 and to know the love of Christ that surpasses knowledge, that you may be filled with all the fullness of God."
                       },
                       {
                           "reference":  "1 John 3:1",
                           "text":  "See what kind of love the Father has given to us, that we should be called children of God; and so we are."
                       },
                       {
                           "reference":  "1 John 4:7-12",
                           "text":  "Beloved, let us love one another, for love is from God, and whoever loves has been born of God and knows God.8 Anyone who does not love does not know God, because God is love. 9 In this the love of God was made manifest among us, that God sent his only Son into the world, so that we might live through him. 10 In this is love, not that we have loved God but that he loved us and sent his Son to be the propitiation for our sins. 11 Beloved, if God so loved us, we also ought to love one another. 12 No one has ever seen God; if we love one another, God abides in us and his love is perfected in us."
                       },
                       {
                           "reference":  "1 John 4:19-21",
                           "text":  "We love because he first loved us. 20 If anyone says, “I love God,” and hates his brother, he is a liar; for he who does not love his brother whom he has seen cannot love God whom he has not seen. 21 And this commandment we have from him: whoever loves God must also love his brother."
                       }
                   ]
    },
    {
        "id":  32,
        "number":  32,
        "statement":  "Precious",
        "declaration":  "I am Precious",
        "stone":  "Pad. Sapphire",
        "image":  "Precious - Padparadscha.png",
        "imagePath":  "assets/gems/gem-32.png",
        "verseCount":  9,
        "verses":  [
                       {
                           "reference":  "Psalm 72:12-14",
                           "text":  "For he delivers the needy when he calls, the poor and him who has no helper. 13 He has pity on the weak and the needy and saves the lives of the needy. 14 From oppression and violence he redeems their life, and precious is their blood in his sight."
                       },
                       {
                           "reference":  "Psalm 116:1-15",
                           "text":  "I love the Lord, because he has heard my voice and my pleas for mercy.\n2 Because he inclined his ear to me, therefore I will call on him as long as I live.\n3 The snares of death encompassed me; the pangs of Sheol laid hold on me; I suffered distress and anguish.\n4 Then I called on the name of the Lord: “O Lord, I pray, deliver my soul!”\n5 Gracious is the Lord, and righteous; our God is merciful.\n6 The Lord preserves the simple; when I was brought low, he saved me.\n7 Return, O my soul, to your rest; for the Lord has dealt bountifully with you.\n8 For you have delivered my soul from death, my eyes from tears, my feet from stumbling;\n9 I will walk before the Lord in the land of the living.\n10 I believed, even when I spoke: “I am greatly afflicted”;\n11 I said in my alarm, “All mankind are liars.”\n12 What shall I render to the Lord for all his benefits to me?\n13 I will lift up the cup of salvation and call on the name of the Lord,\n14 I will pay my vows to the Lord in the presence of all his people.\n15 Precious in the sight of the Lord is the death of his saints."
                       },
                       {
                           "reference":  "Isaiah 43:1-7",
                           "text":  "But now thus says the Lord, he who created you, O Jacob, he who formed you, O Israel:\n“Fear not, for I have redeemed you; I have called you by name, you are mine.\n2 When you pass through the waters, I will be with you; and through the rivers, they shall not overwhelm you; when you walk through fire you shall not be burned, and the flame shall not consume you.\n3 For I am the Lord your God, the Holy One of Israel, your Savior.\nI give Egypt as your ransom, Cush and Seba in exchange for you.\n4 Because you are precious in my eyes, and honored, and I love you,\nI give men in return for you, peoples in exchange for your life.\n5 Fear not, for I am with you; I will bring your offspring from the east, and from the west I will gather you.\n6 I will say to the north, Give up, and to the south, Do not withhold;\nbring my sons from afar and my daughters from the end of the earth,\n7 everyone who is called by my name, whom I created for my glory, whom I formed and made.”"
                       },
                       {
                           "reference":  "Isaiah 49:14-16",
                           "text":  "But Zion said, “The Lord has forsaken me; my Lord has forgotten me.” 15 “Can a woman forget her nursing child, that she should have no compassion on the son of her womb? Even these may forget, yet I will not forget you. 16 Behold, I have engraved you on the palms of my hands; your walls are continually before me."
                       },
                       {
                           "reference":  "Jeremiah 31:3",
                           "text":  "I have loved you with an everlasting love; therefore I have continued my faithfulness to you."
                       },
                       {
                           "reference":  "Zephaniah 3:16-17",
                           "text":  "On that day it shall be said to Jerusalem:\n“Fear not, O Zion; let not your hands grow weak.\n17 The Lord your God is in your midst, a mighty one who will save;\nhe will rejoice over you with gladness; he will quiet you by his love;\nhe will exult over you with loud singing."
                       },
                       {
                           "reference":  "Matthew 12:20",
                           "text":  "A bruised reed he will not break, and a smoldering wick he will not quench, until he brings justice to victory."
                       },
                       {
                           "reference":  "Luke 12:6-7",
                           "text":  "Are not five sparrows sold for two pennies? And not one of them is forgotten before God. 7 Why, even the hairs of your head are all numbered. Fear not; you are of more value than many sparrows."
                       },
                       {
                           "reference":  "1 Peter 1:6-7",
                           "text":  "In this you rejoice, though now for a little while, if necessary, you have been grieved by various trials, 7 so that the tested genuineness of your faith - more precious than gold that perishes though it is tested by fire - may be found to result in praise and glory and honor at the revelation of Jesus Christ."
                       }
                   ]
    },
    {
        "id":  33,
        "number":  33,
        "statement":  "Honored, Unashamed",
        "declaration":  "I am Honored / Unashamed",
        "stone":  "White Pearl",
        "image":  "Honored _ Unashamed - white pearl.png",
        "imagePath":  "assets/gems/gem-33.png",
        "verseCount":  12,
        "verses":  [
                       {
                           "reference":  "1 Chronicles 29:12-13",
                           "text":  "Both riches and honor come from you, and you rule over all. In your hand are power and might, and in your hand it is to make great and to give strength to all. 13 And now we thank you, our God, and praise your glorious name."
                       },
                       {
                           "reference":  "Psalm 8:3-8",
                           "text":  "When I look at your heavens, the work of your fingers, the moon and the stars, which you have set in place, 4 what is man that you are mindful of him, and the son of man that you care for him? 5 Yet you have made him a little lower than the heavenly beings and crowned him with glory and honor.\n6 You have given him dominion over the works of your hands; you have put all things under his feet,\n7 all sheep and oxen, and also the beasts of the field, 8 the birds of the heavens, and the fish of the sea, whatever passes along the paths of the seas."
                       },
                       {
                           "reference":  "Psalm 25:1-3, 20",
                           "text":  "To you, O Lord, I lift up my soul. 2 O my God, in you I trust; let me not be put to shame; let not my enemies exult over me.3 Indeed, none who wait for you shall be put to shame; they shall be ashamed who are wantonly treacherous.\nOh, guard my soul, and deliver me! Let me not be put to shame, for I take refuge in You."
                       },
                       {
                           "reference":  "Psalm 34:4-5",
                           "text":  "I sought the Lord, and he answered me and delivered me from all my fears. 5 Those who look to him are radiant, and their faces shall never be ashamed."
                       },
                       {
                           "reference":  "Psalm 84",
                           "text":  "For a day in your courts is better than a thousand elsewhere. I would rather be a doorkeeper in the house of my God than dwell in the tents of wickedness. 11 For the Lord God is a sun and shield; the Lord bestows favor and honor. No good thing does he withhold from those who walk uprightly.12 O Lord of hosts, blessed is the one who trusts in you!"
                       },
                       {
                           "reference":  "Psalm 91:14-15",
                           "text":  "“Because he holds fast to me in love, I will deliver him; I will protect him, because he knows my name. 15 When he calls to me, I will answer him; I will be with him in trouble; I will rescue him and honor him."
                       },
                       {
                           "reference":  "Proverbs 22:4",
                           "text":  "The reward for humility and fear of the Lord is riches and honor and life."
                       },
                       {
                           "reference":  "Isaiah 54:4",
                           "text":  "Fear not, for you will not be ashamed; be not confounded, for you will not be disgraced; for you will forget the shame of your youth, and the reproach of your widowhood you will remember no more."
                       },
                       {
                           "reference":  "Zephaniah 3:18-19",
                           "text":  "I will gather those of you who mourn for the festival, so that you will no longer suffer reproach. 19 Behold, at that time I will deal with all your oppressors. And I will save the lame and gather the outcast, and I will change their shame into praise and renown in all the earth."
                       },
                       {
                           "reference":  "John 12:25-26",
                           "text":  "Whoever loves his life loses it, and whoever hates his life in this world will keep it for eternal life. 26 If anyone serves me, he must follow me; and where I am, there will my servant be also. If anyone serves me, the Father will honor him."
                       },
                       {
                           "reference":  "Romans 10:9-11",
                           "text":  "If you confess with your mouth that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved. 10 For with the heart one believes and is justified, and with the mouth one confesses and is saved. 11 For the Scripture says, “Everyone who believes in him will not be put to shame.”"
                       },
                       {
                           "reference":  "1 Peter 2:6",
                           "text":  "For it stands in Scripture, “Behold, I am laying in Zion a stone, a cornerstone chosen and precious, and whoever believes in him will not be put to shame.”"
                       }
                   ]
    },
    {
        "id":  34,
        "number":  34,
        "statement":  "For A Purpose",
        "declaration":  "I am for a Purpose",
        "stone":  "Opal",
        "image":  "Purposed - Opal.png",
        "imagePath":  "assets/gems/gem-34.png",
        "verseCount":  20,
        "verses":  [
                       {
                           "reference":  "Genesis 1:26-27",
                           "text":  "Then God said, “Let us make man in our image, after our likeness. And let them have dominion over the fish of the sea and over the birds of the heavens and over the livestock and over all the earth and over every creeping thing that creeps on the earth.” 27 So God created man in his own image in the image of God he created him; male and female he created them."
                       },
                       {
                           "reference":  "1 Samuel 16:7",
                           "text":  "But the Lord said to Samuel, “Do not look on his appearance or on the height of his stature, because I have rejected him. For the Lord sees not as man sees, man looks on the outward appearance, but the Lord looks on the heart.”"
                       },
                       {
                           "reference":  "Ecclesiastes 12:13",
                           "text":  "The end of the matter; all has been heard. Fear God and keep his commandments, for this is the whole duty of man."
                       },
                       {
                           "reference":  "Psalm 138:8",
                           "text":  "The Lord will fulfill his purpose for me; your steadfast love, O Lord, endures forever. Do not forsake the work of your hands."
                       },
                       {
                           "reference":  "Psalm 139:13-16",
                           "text":  "For you created my inmost being; you knit me together in my mother’s womb. 14 I praise you because I am fearfully and wonderfully made; your works are wonderful, I know that full well. 15 My frame was not hidden from you when I was made in the secret place, when I was woven together in the depths of the earth. 16 Your eyes saw my unformed body; all the days ordained for me were written in your book before one of them came to be."
                       },
                       {
                           "reference":  "Proverbs 19:21",
                           "text":  "Many are the plans in the mind of a man, but it is the purpose of the Lord that will stand."
                       },
                       {
                           "reference":  "Jeremiah 29:11-13",
                           "text":  "For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope. 12 Then you will call upon me and come and pray to me, and I will hear you. 13 You will seek me and find me, when you seek me with all your heart."
                       },
                       {
                           "reference":  "Matthew 22:36-40",
                           "text":  "“Teacher, which is the great commandment in the Law?” 37 And he said to him, “You shall love the Lord your God with all your heart and with all your soul and with all your mind. 38 This is the great and first commandment. 39 And a second is like it: You shall love your neighbor as yourself. 40 On these two commandments depend all the Law and the Prophets.”"
                       },
                       {
                           "reference":  "Matthew 28:18-20",
                           "text":  "And Jesus came and said to them, “All authority in heaven and on earth has been given to me.19 Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,20 teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age.”"
                       },
                       {
                           "reference":  "John 4:31-34",
                           "text":  "Meanwhile the disciples were urging him, saying, “Rabbi, eat.” 32 But he said to them, “I have food to eat that you do not know about.” 33 So the disciples said to one another, “Has anyone brought him something to eat?” 34 Jesus said to them, “My food is to do the will of him who sent me and to accomplish his work."
                       },
                       {
                           "reference":  "Romans 8:28-30",
                           "text":  "And we know that for those who love God all things work together for good, for those who are called according to his purpose.29 For those whom he foreknew he also predestined to be conformed to the image of his Son, in order that he might be the firstborn among many brothers. 30 And those whom he predestined he also called, and those whom he called he also justified, and those whom he justified he also glorified."
                       },
                       {
                           "reference":  "1 Corinthians 10:31",
                           "text":  "So, whether you eat or drink, or whatever you do, do all to the glory of God."
                       },
                       {
                           "reference":  "1 Corinthians 6:19-20",
                           "text":  "Or do you not know that your body is a temple of the Holy Spirit within you, whom you have from God? You are not your own, 20 for you were bought with a price. So glorify God in your body."
                       },
                       {
                           "reference":  "Ephesians 1:11-12",
                           "text":  "In him we have obtained an inheritance, having been predestined according to the purpose of him who works all things according to the counsel of his will, 12 so that we who were the first to hope in Christ might be to the praise of his glory. 13 In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit, 14 who is the guarantee of our inheritance until we acquire possession of it, to the praise of his glory."
                       },
                       {
                           "reference":  "Ephesians 2:8-10",
                           "text":  "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God,9 not a result of works, so that no one may boast. For we are his workmanship, created in Christ Jesus for good works, which God prepared beforehand, that we should walk in them."
                       },
                       {
                           "reference":  "Ephesians 3:8-11",
                           "text":  "To me, though I am the very least of all the saints, this grace was given, to preach to the Gentiles the unsearchable riches of Christ, 9 and to bring to light for everyone what is the plan of the mystery hidden for ages in God, who created all things, 10 so that through the church the manifold wisdom of God might now be made known to the rulers and authorities in the heavenly places. 11 This was according to the eternal purpose that he has realized in Christ Jesus our Lord, 12 in whom we have boldness and access with confidence through our faith in him."
                       },
                       {
                           "reference":  "Philippians 2:12-13",
                           "text":  "Therefore, my beloved, as you have always obeyed, so now, not only as in my presence but much more in my absence, work out your own salvation with fear and trembling, 13 for it is God who works in you, both to will and to work for his good pleasure."
                       },
                       {
                           "reference":  "Colossians 1:15-23",
                           "text":  "He is the image of the invisible God, the firstborn of all creation. 16 For by him all things were created, in heaven and on earth, visible and invisible, whether thrones or dominions or rulers or authorities—all things were created through him and for him. 17 And he is before all things, and in him all things hold together. 18 And he is the head of the body, the church. He is the beginning, the firstborn from the dead, that in everything he might be preeminent. 19 For in him all the fullness of God was pleased to dwell, 20 and through him to reconcile to himself all things, whether on earth or in heaven, making peace by the blood of his cross. 21 And you, who once were alienated and hostile in mind, doing evil deeds, 22 he has now reconciled in his body of flesh by his death, in order to present you holy and blameless and above reproach before him, 23 if indeed you continue in the faith, stable and steadfast, not shifting from the hope of the gospel that you heard, which has been proclaimed in all creation under heaven, and of which I, Paul, became a minister."
                       },
                       {
                           "reference":  "2 Timothy 1:9",
                           "text":  "God saved us and called us to a holy calling, not because of our works but because of his own purpose and grace, which he gave us in Christ Jesus before the ages began."
                       },
                       {
                           "reference":  "1 Peter 4:10-11",
                           "text":  "As each has received a gift, use it to serve one another, as good stewards of God\u0027s varied grace: 11 whoever speaks, as one who speaks oracles of God; whoever serves, as one who serves by the strength that God supplies—in order that in everything God may be glorified through Jesus Christ. To him belong glory and dominion forever and ever. Amen."
                       }
                   ]
    },
    {
        "id":  35,
        "number":  35,
        "statement":  "Spirit Filled",
        "declaration":  "I am Spirit Filled",
        "stone":  "Blue Opal",
        "image":  "Holy Spirit Filled - Blue Opal.png",
        "imagePath":  "assets/gems/gem-35.png",
        "verseCount":  26,
        "verses":  [
                       {
                           "reference":  "Exodus 31:1-5 — The first person filled with the Holy Spirit.",
                           "text":  "The Lord said to Moses, 2 “See, I have called by name Bezalel the son of Uri, son of Hur, of the tribe of Judah, 3 and I have filled him with the Spirit of God, with ability and intelligence, with knowledge and all craftsmanship, 4 to devise artistic designs, to work in gold, silver, and bronze, 5 in cutting stones for setting, and in carving wood, to work in every craft."
                       },
                       {
                           "reference":  "Isaiah 44:1-3",
                           "text":  "“But now hear, O Jacob my servant, Israel whom I have chosen!\n2 Thus says the Lord who made you, who formed you from the womb and will help you:\nFear not, O Jacob my servant, Jeshurun whom I have chosen.\n3 For I will pour water on the thirsty land, and streams on the dry ground;\nI will pour my Spirit upon your offspring, and my blessing on your descendants."
                       },
                       {
                           "reference":  "Zechariah 4:6",
                           "text":  "Then he said to me, “This is the word of the Lord to Zerubbabel: Not by might, nor by power, but by my Spirit, says the Lord of hosts."
                       },
                       {
                           "reference":  "Matthew 3:11",
                           "text":  "“I (John) baptize you with water for repentance, but he who is coming after me is mightier than I, whose sandals I am not worthy to carry. He will baptize you with the Holy Spirit and fire."
                       },
                       {
                           "reference":  "Luke 11:9-13",
                           "text":  "And I tell you, ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you. 10 For everyone who asks receives, and the one who seeks finds, and to the one who knocks it will be opened. 11 What father among you, if his son asks for a fish, will instead of a fish give him a serpent; 12 or if he asks for an egg, will give him a scorpion? 13 If you then, who are evil, know how to give good gifts to your children, how much more will the heavenly Father give the Holy Spirit to those who ask him!”"
                       },
                       {
                           "reference":  "John 3:4-8",
                           "text":  "Nicodemus said to him, “How can a man be born when he is old? Can he enter a second time into his mother\u0027s womb and be born?” 5 Jesus answered, “Truly, truly, I say to you, unless one is born of water and the Spirit, he cannot enter the kingdom of God. 6 That which is born of the flesh is flesh, and that which is born of the Spirit is spirit. 7 Do not marvel that I said to you, ‘You must be born again.’ 8 The wind blows where it wishes, and you hear its sound, but you do not know where it comes from or where it goes. So it is with everyone who is born of the Spirit.”"
                       },
                       {
                           "reference":  "John 4:23-24",
                           "text":  "But the hour is coming, and is now here, when the true worshipers will worship the Father in spirit and truth, for the Father is seeking such people to worship him. 24 God is spirit, and those who worship him must worship in spirit and truth."
                       },
                       {
                           "reference":  "John 6:63",
                           "text":  "It is the Spirit who gives life; the flesh is no help at all. The words that I have spoken to you (vs. 53-58 …whoever eats of my flesh and drinks my blood has eternal life… )are spirit and life."
                       },
                       {
                           "reference":  "John 7:37-39",
                           "text":  "On the last day of the feast, the great day, Jesus stood up and cried out, “If anyone thirsts, let him come to me and drink.38 Whoever believes in me, as the Scripture has said, ‘Out of his heart will flow rivers of living water.’” 39 Now this he said about the Spirit, whom those who believed in him were to receive, for as yet the Spirit had not been given, because Jesus was not yet glorified."
                       },
                       {
                           "reference":  "John 14:15-17, 23, 25",
                           "text":  "“If you love me, you will keep my commandments. 16 And I will ask the Father, and he will give you another Helper, to be with you forever, 17 even the Spirit of truth, whom the world cannot receive, because it neither sees him nor knows him. You know him, for he dwells with you and will be in you.\n23 Jesus answered him, “If anyone loves me, he will keep my word, and my Father will love him, and we will come to him and make our home with him.\n25 “These things I have spoken to you while I am still with you. 26 But the Helper, the Holy Spirit, whom the Father will send in my name, he will teach you all things and bring to your remembrance all that I have said to you."
                       },
                       {
                           "reference":  "John 16:13-14",
                           "text":  "When the Spirit of truth comes, he will guide you into all the truth, for he will not speak on his own authority, but whatever he hears he will speak, and he will declare to you the things that are to come.14 He will glorify me, for he will take what is mine and declare it to you."
                       },
                       {
                           "reference":  "John 20:21-22",
                           "text":  "Jesus said to them again, “Peace be with you. As the Father has sent me, even so I am sending you.” 22 And when he had said this, he breathed on them and said to them, “Receive the Holy Spirit. 23 If you forgive the sins of any, they are forgiven them; if you withhold forgiveness from any, it is withheld.”"
                       },
                       {
                           "reference":  "Acts 1:8",
                           "text":  "But you will receive power when the Holy Spirit has come upon you, and you will be my witnesses in Jerusalem and in all Judea and Samaria, and to the end of the earth.”"
                       },
                       {
                           "reference":  "Acts 2:1-18",
                           "text":  "When the day of Pentecost arrived, they were all together in one place. 2 And suddenly there came from heaven a sound like a mighty rushing wind, and it filled the entire house where they were sitting. 3 And divided tongues as of fire appeared to them and rested on each one of them. 4 And they were all filled with the Holy Spirit and began to speak in other tongues as the Spirit gave them utterance. 5 Now there were dwelling in Jerusalem Jews, devout men from every nation under heaven.6 And at this sound the multitude came together, and they were bewildered, because each one was hearing them speak in his own language. 7 And they were amazed and astonished, saying, “Are not all these who are speaking Galileans? 8 And how is it that we hear, each of us in his own native language?9 Parthians and Medes and Elamites and residents of Mesopotamia, Judea and Cappadocia, Pontus and Asia, 10 Phrygia and Pamphylia, Egypt and the parts of Libya belonging to Cyrene, and visitors from Rome,11 both Jews and proselytes, Cretans and Arabians—we hear them telling in our own tongues the mighty works of God.” 12 And all were amazed and perplexed, saying to one another, “What does this mean?” 13 But others mocking said, “They are filled with new wine.” 14 But Peter, standing with the eleven, lifted up his voice and addressed them: “Men of Judea and all who dwell in Jerusalem, let this be known to you, and give ear to my words. 15 For these people are not drunk, as you suppose, since it is only the third hour of the day. 16 But this is what was uttered through the prophet Joel:\n17 “‘And in the last days it shall be, God declares,\nthat I will pour out my Spirit on all flesh,\nand your sons and your daughters shall prophesy,\nand your young men shall see visions,\nand your old men shall dream dreams;\n18 even on my male servants and female servants\nin those days I will pour out my Spirit, and they shall prophesy.\n38 And Peter said to them, “Repent and be baptized every one of you in the name of Jesus Christ for the forgiveness of your sins, and you will receive the gift of the Holy Spirit."
                       },
                       {
                           "reference":  "Romans 5:5",
                           "text":  "and hope does not put us to shame, because God\u0027s love has been poured into our hearts through the Holy Spirit who has been given to us."
                       },
                       {
                           "reference":  "Romans 8:5-17",
                           "text":  "For those who live according to the flesh set their minds on the things of the flesh, but those who live according to the Spirit set their minds on the things of the Spirit. 6 For to set the mind on the flesh is death, but to set the mind on the Spirit is life and peace. 7 For the mind that is set on the flesh is hostile to God, for it does not submit to God\u0027s law; indeed, it cannot. 8 Those who are in the flesh cannot please God. 9 You, however, are not in the flesh but in the Spirit, if in fact the Spirit of God dwells in you. Anyone who does not have the Spirit of Christ does not belong to him. 10 But if Christ is in you, although the body is dead because of sin, the Spirit is life because of righteousness. 11 If the Spirit of him who raised Jesus from the dead dwells in you, he who raised Christ Jesus from the dead will also give life to your mortal bodies through his Spirit who dwells in you. 12 So then, brothers, we are debtors, not to the flesh, to live according to the flesh. 13 For if you live according to the flesh you will die, but if by the Spirit you put to death the deeds of the body, you will live. 14 For all who are led by the Spirit of God are sons of God. 15 For you did not receive the spirit of slavery to fall back into fear, but you have received the Spirit of adoption as sons, by whom we cry, “Abba! Father!” 16 The Spirit himself bears witness with our spirit that we are children of God,17 and if children, then heirs—heirs of God and fellow heirs with Christ, provided we suffer with him in order that we may also be glorified with him."
                       },
                       {
                           "reference":  "Romans 8:26-27",
                           "text":  "Likewise, the Spirit helps us in our weakness. For we do not know what to pray for as we ought, but the Spirit himself intercedes for us with groanings too deep for words. 27 And he who searches hearts knows what is the mind of the Spirit, because the Spirit intercedes for the saints according to the will of God."
                       },
                       {
                           "reference":  "1 Corinthians 12:4-11",
                           "text":  "Now there are varieties of gifts, but the same Spirit; 5 and there are varieties of service, but the same Lord; 6 and there are varieties of activities, but it is the same God who empowers them all in everyone. 7 To each is given the manifestation of the Spirit for the common good. 8 For to one is given through the Spirit the utterance of wisdom, and to another the utterance of knowledge according to the same Spirit, 9 to another faith by the same Spirit, to another gifts of healing by the one Spirit, 10 to another the working of miracles, to another prophecy, to another the ability to distinguish between spirits, to another various kinds of tongues, to another the interpretation of tongues. 11 All these are empowered by one and the same Spirit, who apportions to each one individually as he wills."
                       },
                       {
                           "reference":  "2 Corinthians 1:22",
                           "text":  "God has also put his seal on us and given us his Spirit in our hearts as a guarantee."
                       },
                       {
                           "reference":  "2 Corinthians 3:17",
                           "text":  "Now the Lord is the Spirit, and where the Spirit of the Lord is, there is freedom. 18 And we all, with unveiled face, beholding the glory of the Lord, are being transformed into the same image from one degree of glory to another. For this comes from the Lord who is the Spirit."
                       },
                       {
                           "reference":  "Galatians 5:16-25",
                           "text":  "But I say, walk by the Spirit, and you will not gratify the desires of the flesh. 17 For the desires of the flesh are against the Spirit, and the desires of the Spirit are against the flesh, for these are opposed to each other, to keep you from doing the things you want to do.18 But if you are led by the Spirit, you are not under the law. 19 Now the works of the flesh are evident: sexual immorality, impurity, sensuality,20 idolatry, sorcery, enmity, strife, jealousy, fits of anger, rivalries, dissensions, divisions,21 envy, drunkenness, orgies, and things like these. I warn you, as I warned you before, that those who do such things will not inherit the kingdom of God. 22 But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, 23 gentleness, self-control; against such things there is no law. 24 And those who belong to Christ Jesus have crucified the flesh with its passions and desires. 25 If we live by the Spirit, let us also keep in step with the Spirit."
                       },
                       {
                           "reference":  "Ephesians 1:13-14",
                           "text":  "In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit, 14 who is the guarantee of our inheritance until we acquire possession of it, to the praise of his glory."
                       },
                       {
                           "reference":  "Ephesians 4:30",
                           "text":  "And do not grieve the Holy Spirit of God, by whom you were sealed for the day of redemption. 31 Let all bitterness and wrath and anger and clamor and slander be put away from you, along with all malice. 32 Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you."
                       },
                       {
                           "reference":  "Ephesians 5:18-20",
                           "text":  "And do not get drunk with wine, for that is debauchery, but be filled with the Spirit, 19 addressing one another in psalms and hymns and spiritual songs, singing and making melody to the Lord with your heart, 20 giving thanks always and for everything to God the Father in the name of our Lord Jesus Christ."
                       },
                       {
                           "reference":  "2 Timothy 1:7",
                           "text":  "for God gave us a spirit not of fear but of power and love and self-control."
                       },
                       {
                           "reference":  "1 John 4:11-15",
                           "text":  "Beloved, if God so loved us, we also ought to love one another.12 No one has ever seen God; if we love one another, God abides in us and his love is perfected in us. By this we know that we abide in him and he in us, because he has given us of his Spirit.14 And we have seen and testify that the Father has sent his Son to be the Savior of the world.15 Whoever confesses that Jesus is the Son of God, God abides in him, and he in God."
                       }
                   ]
    },
    {
        "id":  36,
        "number":  36,
        "statement":  "A Temple",
        "declaration":  "I am a Temple",
        "stone":  "Tanzanite",
        "image":  "Temple - Tanzanite.png",
        "imagePath":  "assets/gems/gem-36.png",
        "verseCount":  8,
        "verses":  [
                       {
                           "reference":  "Matthew 7:24-27",
                           "text":  "“Everyone then who hears these words of mine and does them will be like a wise man who built his house on the rock. And the rain fell, and the floods came, and the winds blew and beat on that house, but it did not fall, because it had been founded on the rock. And everyone who hears these words of mine and does not do them will be like a foolish man who built his house on the sand. And the rain fell, and the floods came, and the winds blew and beat against that house, and it fell, and great was the fall of it.”"
                       },
                       {
                           "reference":  "1 Corinthians 3:9, 16-17",
                           "text":  "For we are God\u0027s fellow workers. You are God\u0027s field, God\u0027s building…\n16 Do you not know that you are God\u0027s temple and that God\u0027s Spirit dwells in you? 17 If anyone destroys God\u0027s temple, God will destroy him. For God\u0027s temple is holy, and you are that temple."
                       },
                       {
                           "reference":  "1 Corinthians 6:19-20",
                           "text":  "19 Or do you not know that your body is a temple of the Holy Spirit within you, whom you have from God? You are not your own, 20 for you were bought with a price. So glorify God in your body."
                       },
                       {
                           "reference":  "2 Corinthians 6:14-18",
                           "text":  "Do not be unequally yoked with unbelievers. For what partnership has righteousness with lawlessness? Or what fellowship has light with darkness? 15 What accord has Christ with Belial? Or what portion does a believer share with an unbeliever? 16 What agreement has the temple of God with idols? For we are the temple of the living God; as God said, “I will make my dwelling among them and walk among them, and I will be their God, and they shall be my people.17 Therefore go out from their midst, and be separate from them, says the Lord, and touch no unclean thing; then I will welcome you,18 and I will be a father to you, and you shall be sons and daughters to me, says the Lord Almighty.”"
                       },
                       {
                           "reference":  "Ephesians 2:18-22",
                           "text":  "For through him we both have access in one Spirit to the Father. 19 So then you are no longer strangers and aliens, but you are fellow citizens with the saints and members of the household of God, 20 built on the foundation of the apostles and prophets, Christ Jesus himself being the cornerstone, 21 in whom the whole structure, being joined together, grows into a holy temple in the Lord. 22 In him you also are being built together into a dwelling place for God by the Spirit."
                       },
                       {
                           "reference":  "Hebrews 3:5-6",
                           "text":  "Now Moses was faithful in all God\u0027s house as a servant, to testify to the things that were to be spoken later, 6 but Christ is faithful over God\u0027s house as a son. And we are his house, if indeed we hold fast our confidence and our boasting in our hope."
                       },
                       {
                           "reference":  "1 Peter 2:4-7",
                           "text":  "As you come to him, a living stone rejected by men but in the sight of God chosen and precious, you yourselves like living stones are being built up as a spiritual house, to be a holy priesthood, to offer spiritual sacrifices acceptable to God through Jesus Christ. For it stands in Scripture:\n“Behold, I am laying in Zion a stone, a cornerstone chosen and precious, and whoever believes in him will not be put to shame.”"
                       },
                       {
                           "reference":  "Revelation 3:11-12",
                           "text":  "I am coming soon. Hold fast what you have, so that no one may seize your crown. 12 The one who conquers, I will make him a pillar in the temple of my God. Never shall he go out of it, and I will write on him the name of my God, and the name of the city of my God, the new Jerusalem, which comes down from my God out of heaven, and my own new name."
                       }
                   ]
    },
    {
        "id":  37,
        "number":  37,
        "statement":  "A Priest of the Most High",
        "declaration":  "I am a Priest of the Most High",
        "stone":  "Peridot",
        "image":  "Priest - Peridot .png",
        "imagePath":  "assets/gems/gem-37.png",
        "verseCount":  13,
        "verses":  [
                       {
                           "reference":  "Exodus 19:4-6",
                           "text":  "You yourselves have seen what I did to the Egyptians, and how I bore you on eagles\u0027 wings and brought you to myself. 5 Now therefore, if you will indeed obey my voice and keep my covenant, you shall be my treasured possession among all peoples, for all the earth is mine;6 and you shall be to me a kingdom of priests and a holy nation.’ These are the words that you shall speak to the people of Israel.”"
                       },
                       {
                           "reference":  "Isaiah 61:6, 10-11",
                           "text":  "but you shall be called the priests of the Lord; they shall speak of you as the ministers of our God; you shall eat the wealth of the nations, and in their glory, you shall boast…\nI will greatly rejoice in the Lord; my soul shall exult in my God, for he has clothed me with the garments of salvation; he has covered me with the robe of righteousness, as a bridegroom decks himself like a priest with a beautiful headdress, and as a bride adorns herself with her jewels. 11 For as the earth brings forth its sprouts, and as a garden causes what is sown in it to sprout up, so the Lord God will cause righteousness and praise to sprout up before all the nations."
                       },
                       {
                           "reference":  "1 Peter 2:5",
                           "text":  "You yourselves like living stones are being built up as a spiritual house, to be a holy priesthood, to offer spiritual sacrifices acceptable to God through Jesus Christ."
                       },
                       {
                           "reference":  "1 Peter 2:9",
                           "text":  "But you are a chosen race, a royal priesthood, a holy nation, a people for his own possession, that you may proclaim the excellencies of him who called you out of darkness into his marvelous light."
                       },
                       {
                           "reference":  "Revelation 5:8-10",
                           "text":  "And when he had taken the scroll, the four living creatures and the twenty-four elders fell down before the Lamb, each holding a harp, and golden bowls full of incense, which are the prayers of the saints. 9 And they sang a new song, saying, “Worthy are you to take the scroll and to open its seals, for you were slain, and by your blood you ransomed people for God from every tribe and language and people and nation, 10 and you have made them a kingdom and priests to our God, and they shall reign on the earth.”"
                       },
                       {
                           "reference":  "Hebrews 2:15-18",
                           "text":  "Since therefore the children share in flesh and blood, he himself likewise partook of the same things, that through death he might destroy the one who has the power of death, that is, the devil, 15 and deliver all those who through fear of death were subject to lifelong slavery.16 For surely it is not angels that he helps, but he helps the offspring of Abraham. 17 Therefore he had to be made like his brothers in every respect, so that he might become a merciful and faithful high priest in the service of God, to make propitiation for the sins of the people.18 For because he himself has suffered when tempted, he is able to help those who are being tempted.",
                           "section":  "Hebrews Verses About Jesus Being Our High Priest"
                       },
                       {
                           "reference":  "Hebrews 4:14-16",
                           "text":  "Since then we have a great high priest who has passed through the heavens, Jesus, the Son of God, let us hold fast our confession. 15 For we do not have a high priest who is unable to sympathize with our weaknesses, but one who in every respect has been tempted as we are, yet without sin. 16 Let us then with confidence draw near to the throne of grace, that we may receive mercy and find grace to help in time of need."
                       },
                       {
                           "reference":  "Hebrews 5:1-10 (Psalm 110)",
                           "text":  "For every high priest chosen from among men is appointed to act on behalf of men in relation to God, to offer gifts and sacrifices for sins. 2 He can deal gently with the ignorant and wayward, since he himself is beset with weakness. 3 Because of this he is obligated to offer sacrifice for his own sins just as he does for those of the people. 4 And no one takes this honor for himself, but only when called by God, just as Aaron was. 5 So also Christ did not exalt himself to be made a high priest, but was appointed by him who said to him, “You are my Son, today I have begotten you”; 6 as he says also in another place, “You are a priest forever, after the order of Melchizedek.” the days of his flesh, Jesus offered up prayers and supplications, with loud cries and tears, to him who was able to save him from death, and he was heard because of his reverence. 8 Although he was a son, he learned obedience through what he suffered. 9 And being made perfect, he became the source of eternal salvation to all who obey him, 10 being designated by God a high priest after the order of Melchizedek."
                       },
                       {
                           "reference":  "Hebrews 6:13-20",
                           "text":  "For when God made a promise to Abraham, since he had no one greater by whom to swear, he swore by himself, 14 saying, “Surely I will bless you and multiply you.” 15 And thus Abraham, having patiently waited, obtained the promise. 16 For people swear by something greater than themselves, and in all their disputes an oath is final for confirmation. 17 So when God desired to show more convincingly to the heirs of the promise the unchangeable character of his purpose, he guaranteed it with an oath, 18 so that by two unchangeable things, in which it is impossible for God to lie, we who have fled for refuge might have strong encouragement to hold fast to the hope set before us. 19 We have this as a sure and steadfast anchor of the soul, a hope that enters into the inner place behind the curtain, 20 where Jesus has gone as a forerunner on our behalf, having become a high priest forever after the order of Melchizedek."
                       },
                       {
                           "reference":  "Hebrews 7",
                           "text":  "For this Melchizedek, king of Salem, priest of the Most High God, met Abraham returning from the slaughter of the kings and blessed him, 2 and to him Abraham apportioned a tenth part of everything. He is first, by translation of his name, king of righteousness, and then he is also king of Salem, that is, king of peace. 3 He is without father or mother or genealogy, having neither beginning of days nor end of life, but resembling the Son of God he continues a priest forever. 4 See how great this man was to whom Abraham the patriarch gave a tenth of the spoils! 5 And those descendants of Levi who receive the priestly office have a commandment in the law to take tithes from the people, that is, from their brothers, though these also are descended from Abraham. 6 But this man who does not have his descent from them received tithes from Abraham and blessed him who had the promises. 7 It is beyond dispute that the inferior is blessed by the superior. 8 In the one case tithes are received by mortal men, but in the other case, by one of whom it is testified that he lives. 9 One might even say that Levi himself, who receives tithes, paid tithes through Abraham, 10 for he was still in the loins of his ancestor when Melchizedek met him.\nJesus Compared to Melchizedek…\n11 Now if perfection had been attainable through the Levitical priesthood (for under it the people received the law), what further need would there have been for another priest to arise after the order of Melchizedek, rather than one named after the order of Aaron? 12 For when there is a change in the priesthood, there is necessarily a change in the law as well. 13 For the one of whom these things are spoken belonged to another tribe, from which no one has ever served at the altar. 14 For it is evident that our Lord was descended from Judah, and in connection with that tribe Moses said nothing about priests. 15 This becomes even more evident when another priest arises in the likeness of Melchizedek, 16 who has become a priest, not on the basis of a legal requirement concerning bodily descent, but by the power of an indestructible life. 17 For it is witnessed of him, “You are a priest forever, after the order of Melchizedek.” 18 For on the one hand, a former commandment is set aside because of its weakness and uselessness 19 (for the law made nothing perfect); but on the other hand, a better hope is introduced, through which we draw near to God. 20 And it was not without an oath. For those who formerly became priests were made such without an oath, 21 but this one was made a priest with an oath by the one who said to him: “The Lord has sworn and will not change his mind, ‘You are a priest forever.’” 22 This makes Jesus the guarantor of a better covenant. 23 The former priests were many in number, because they were prevented by death from continuing in office, 24 but he holds his priesthood permanently, because he continues forever. 25 Consequently, he is able to save to the uttermost those who draw near to God through him, since he always lives to make intercession for them. 26 For it was indeed fitting that we should have such a high priest, holy, innocent, unstained, separated from sinners, and exalted above the heavens. 27 He has no need, like those high priests, to offer sacrifices daily, first for his own sins and then for those of the people, since he did this once for all when he offered up himself. 28 For the law appoints men in their weakness as high priests, but the word of the oath, which came later than the law, appoints a Son who has been made perfect forever."
                       },
                       {
                           "reference":  "Hebrews 8:1-2",
                           "text":  "Now the point in what we are saying is this: we have such a high priest, one who is seated at the right hand of the throne of the Majesty in heaven, 2 a minister in the holy places, in the true tent that the Lord set up, not man."
                       },
                       {
                           "reference":  "Hebrews 9:11-28",
                           "text":  "But when Christ appeared as a high priest of the good things that have come, then through the greater and more perfect tent (not made with hands, that is, not of this creation) 12 he entered once for all into the holy places, not by means of the blood of goats and calves but by means of his own blood, thus securing an eternal redemption. 13 For if the blood of goats and bulls, and the sprinkling of defiled persons with the ashes of a heifer, sanctify for the purification of the flesh, 14 how much more will the blood of Christ, who through the eternal Spirit offered himself without blemish to God, purify our conscience from dead works to serve the living God. 15 Therefore he is the mediator of a new covenant, so that those who are called may receive the promised eternal inheritance, since a death has occurred that redeems them from the transgressions committed under the first covenant. 16 For where a will is involved, the death of the one who made it must be established. 17 For a will takes effect only at death, since it is not in force as long as the one who made it is alive. 18 Therefore not even the first covenant was inaugurated without blood. 19 For when every commandment of the law had been declared by Moses to all the people, he took the blood of calves and goats, with water and scarlet wool and hyssop, and sprinkled both the book itself and all the people,20 saying, “This is the blood of the covenant that God commanded for you.” 21 And in the same way he sprinkled with the blood both the tent and all the vessels used in worship. 22 Indeed, under the law almost everything is purified with blood, and without the shedding of blood there is no forgiveness of sins. 23 Thus it was necessary for the copies of the heavenly things to be purified with these rites, but the heavenly things themselves with better sacrifices than these.24 For Christ has entered, not into holy places made with hands, which are copies of the true things, but into heaven itself, now to appear in the presence of God on our behalf. 25 Nor was it to offer himself repeatedly, as the high priest enters the holy places every year with blood not his own, 26 for then he would have had to suffer repeatedly since the foundation of the world. But as it is, he has appeared once for all at the end of the ages to put away sin by the sacrifice of himself. 27 And just as it is appointed for man to die once, and after that comes judgment, 28 so Christ, having been offered once to bear the sins of many, will appear a second time, not to deal with sin but to save those who are eagerly waiting for him."
                       },
                       {
                           "reference":  "Hebrews 10:19-22",
                           "text":  "Therefore, brothers, since we have confidence to enter the holy places by the blood of Jesus, 20 by the new and living way that he opened for us through the curtain, that is, through his flesh, 21 and since we have a great priest over the house of God, 22 let us draw near with a true heart in full assurance of faith, with our hearts sprinkled clean from an evil conscience and our bodies washed with pure water."
                       }
                   ]
    },
    {
        "id":  38,
        "number":  38,
        "statement":  "An Ambassador, Witness",
        "declaration":  "I am an Ambassador / Witness",
        "stone":  "Copper Nugget",
        "image":  "Ambassador _ Witness - Copper Badge.png",
        "imagePath":  "assets/gems/gem-38.png",
        "verseCount":  15,
        "verses":  [
                       {
                           "reference":  "Isaiah 43:10-13",
                           "text":  "“You are my witnesses,” declares the Lord, “and my servant whom I have chosen, that you may know and believe me and understand that I am he.\nBefore me no god was formed, nor shall there be any after me.\n11 I, I am the Lord, and besides me there is no savior.\n12 I declared and saved and proclaimed, when there was no strange god among you; and you are my witnesses,” declares the Lord, “and I am God.\n13 Also henceforth I am he; there is none who can deliver from my hand; I work, and who can turn it back?”"
                       },
                       {
                           "reference":  "Matthew 5:15-16",
                           "text":  "“You are the light of the world. A city set on a hill cannot be hidden. 15 Nor do people light a lamp and put it under a basket, but on a stand, and it gives light to all in the house. 16 In the same way, let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven."
                       },
                       {
                           "reference":  "Matthew 28:18-20",
                           "text":  "And Jesus came and said to them, “All authority in heaven and on earth has been given to me. 19 Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, 20 teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age.”"
                       },
                       {
                           "reference":  "John 20:19-23",
                           "text":  "On the evening of that day, the first day of the week, the doors being locked where the disciples were for fear of the Jews, Jesus came and stood among them and said to them, “Peace be with you.” 20 When he had said this, he showed them his hands and his side. Then the disciples were glad when they saw the Lord. 21 Jesus said to them again, “Peace be with you. As the Father has sent me, even so I am sending you.” 22 And when he had said this, he breathed on them and said to them, “Receive the Holy Spirit. 23 If you forgive the sins of any, they are forgiven them; if you withhold forgiveness from any, it is withheld.”"
                       },
                       {
                           "reference":  "Romans 1:16",
                           "text":  "For I am not ashamed of the gospel, for it is the power of God for salvation to everyone who believes, to the Jew first and also to the Greek."
                       },
                       {
                           "reference":  "Romans 10:14-15",
                           "text":  ""
                       },
                       {
                           "reference":  "Acts 1:8",
                           "text":  "But you will receive power when the Holy Spirit has come upon you, and you will be my witnesses in Jerusalem and in all Judea and Samaria, and to the end of the earth.”"
                       },
                       {
                           "reference":  "Acts 5:30-32",
                           "text":  "The God of our fathers raised Jesus, whom you killed by hanging him on a tree. 31 God exalted him at his right hand as Leader and Savior, to give repentance to Israel and forgiveness of sins. 32 And we are witnesses to these things, and so is the Holy Spirit, whom God has given to those who obey him.”"
                       },
                       {
                           "reference":  "Acts 10:34-48",
                           "text":  "So Peter opened his mouth and said: “Truly I understand that God shows no partiality, 35 but in every nation anyone who fears him and does what is right is acceptable to him. 36 As for the word that he sent to Israel, preaching good news of peace through Jesus Christ (he is Lord of all), 37 you yourselves know what happened throughout all Judea, beginning from Galilee after the baptism that John proclaimed: 38 how God anointed Jesus of Nazareth with the Holy Spirit and with power. He went about doing good and healing all who were oppressed by the devil, for God was with him. 39 And we are witnesses of all that he did both in the country of the Jews and in Jerusalem. They put him to death by hanging him on a tree, 40 but God raised him on the third day and made him to appear, 41 not to all the people but to us who had been chosen by God as witnesses, who ate and drank with him after he rose from the dead. 42 And he commanded us to preach to the people and to testify that he is the one appointed by God to be judge of the living and the dead.43 To him all the prophets bear witness that everyone who believes in him receives forgiveness of sins through his name.” 44 While Peter was still saying these things, the Holy Spirit fell on all who heard the word. 45 And the believers from among the circumcised who had come with Peter were amazed, because the gift of the Holy Spirit was poured out even on the Gentiles. 46 For they were hearing them speaking in tongues and extolling God. Then Peter declared, 47 “Can anyone withhold water for baptizing these people, who have received the Holy Spirit just as we have?” 48 And he commanded them to be baptized in the name of Jesus Christ. Then they asked him to remain for some days."
                       },
                       {
                           "reference":  "2 Corinthians 5:16-21",
                           "text":  "From now on, therefore, we regard no one according to the flesh. Even though we once regarded Christ according to the flesh, we regard him thus no longer.17 Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come. 18 All this is from God, who through Christ reconciled us to himself and gave us the ministry of reconciliation; 19 that is, in Christ God was reconciling the world to himself, not counting their trespasses against them, and entrusting to us the message of reconciliation. 20 Therefore, we are ambassadors for Christ, God making his appeal through us. We implore you on behalf of Christ, be reconciled to God. 21 For our sake he made him to be sin who knew no sin, so that in him we might become the righteousness of God."
                       },
                       {
                           "reference":  "Ephesians 6:19-20",
                           "text":  "Pray also for me, that words may be given to me in opening my mouth boldly to proclaim the mystery of the gospel, 20 for which I am an ambassador in chains, that I may declare it boldly, as I ought to speak."
                       },
                       {
                           "reference":  "2 Timothy 2:1-2",
                           "text":  "You then, my child, be strengthened by the grace that is in Christ Jesus, 2 and what you have heard from me in the presence of many witnesses entrust to faithful men, who will be able to teach others also."
                       },
                       {
                           "reference":  "2 Timothy 2:15",
                           "text":  "Do your best to present yourself to God as one approved, a worker who has no need to be ashamed, rightly handling the word of truth."
                       },
                       {
                           "reference":  "1 Peter 2:9",
                           "text":  "But you are a chosen race, a royal priesthood, a holy nation, a people for his own possession, that you may proclaim the excellencies of him who called you out of darkness into his marvelous light."
                       },
                       {
                           "reference":  "1 Peter 3:13-17",
                           "text":  "Now who is there to harm you if you are zealous for what is good? 14 But even if you should suffer for righteousness\u0027 sake, you will be blessed. Have no fear of them, nor be troubled, 15 but in your hearts honor Christ the Lord as holy, always being prepared to make a defense to anyone who asks you for a reason for the hope that is in you; yet do it with gentleness and respect, 16 having a good conscience, so that, when you are slandered, those who revile your good behavior in Christ may be put to shame. 17 For it is better to suffer for doing good, if that should be God\u0027s will, than for doing evil."
                       }
                   ]
    },
    {
        "id":  39,
        "number":  39,
        "statement":  "A Fragrant Aroma",
        "declaration":  "I am a Fragrant Aroma",
        "stone":  "Mother of Pearl",
        "image":  "Fragrant Aroma - Mother of Pearl .png",
        "imagePath":  "assets/gems/gem-39.png",
        "verseCount":  8,
        "verses":  [
                       {
                           "reference":  "Psalm 141:1-2",
                           "text":  "O Lord, I call upon you; hasten to me! Give ear to my voice when I call to you!\n2 Let my prayer be counted as incense before you, and the lifting up of my hands as the evening sacrifice!"
                       },
                       {
                           "reference":  "Ezekiel 20:40-41",
                           "text":  "“For on my holy mountain, the mountain height of Israel, declares the Lord God, there all the house of Israel, all of them, shall serve me in the land. There I will accept them, and there I will require your contributions and the choicest of your gifts, with all your sacred offerings. 41 As a pleasing aroma I will accept you, when I bring you out from the peoples and gather you out of the countries where you have been scattered. And I will manifest my holiness among you in the sight of the nations."
                       },
                       {
                           "reference":  "Romans 12:1",
                           "text":  "I appeal to you therefore, brothers, by the mercies of God, to present your bodies as a living sacrifice, holy and acceptable to God, which is your spiritual worship. 2 Do not be conformed to this world, but be transformed by the renewal of your mind, that by testing you may discern what is the will of God, what is good and acceptable and perfect."
                       },
                       {
                           "reference":  "2 Corinthians 2:14-16",
                           "text":  "But thanks be to God, who in Christ always leads us in triumphal procession, and through us spreads the fragrance of the knowledge of him everywhere. 15 For we are the aroma of Christ to God among those who are being saved and among those who are perishing, 16 to one a fragrance from death to death, to the other a fragrance from life to life. Who is sufficient for these things?"
                       },
                       {
                           "reference":  "Ephesians 5:1-2",
                           "text":  "Therefore, be imitators of God, as beloved children. 2 And walk in love, as Christ loved us and gave himself up for us, a fragrant offering and sacrifice to God."
                       },
                       {
                           "reference":  "Hebrews 13:10-16",
                           "text":  "We have an altar from which those who serve the tent have no right to eat. 11 For the bodies of those animals whose blood is brought into the holy places by the high priest as a sacrifice for sin are burned outside the camp. 12 So Jesus also suffered outside the gate in order to sanctify the people through his own blood. 13 Therefore let us go to him outside the camp and bear the reproach he endured. 14 For here we have no lasting city, but we seek the city that is to come. 15 Through him then let us continually offer up a sacrifice of praise to God, that is, the fruit of lips that acknowledge his name.16 Do not neglect to do good and to share what you have, for such sacrifices are pleasing to God."
                       },
                       {
                           "reference":  "1 Peter 2:5",
                           "text":  "you yourselves like living stones are being built up as a spiritual house, to be a holy priesthood, to offer spiritual sacrifices acceptable to God through Jesus Christ."
                       },
                       {
                           "reference":  "Revelation 5:8-10",
                           "text":  "And when he had taken the scroll, the four living creatures and the twenty-four elders fell down before the Lamb, each holding a harp, and golden bowls full of incense, which are the prayers of the saints. 9 And they sang a new song, saying,\n“Worthy are you to take the scroll and to open its seals, for you were slain, and by your blood you ransomed people for God from every tribe and language and people and nation,\n10 and you have made them a kingdom and priests to our God, and they shall reign on the earth.”"
                       }
                   ]
    },
    {
        "id":  40,
        "number":  40,
        "statement":  "Citizen of Heaven",
        "declaration":  "I am a Citizen of Heaven",
        "stone":  "Gold Street",
        "image":  "Citizen of Heaven - Streets of Gold.png",
        "imagePath":  "assets/gems/gem-40.png",
        "verseCount":  4,
        "verses":  [
                       {
                           "reference":  "Philippians 3:20",
                           "text":  "But our citizenship is in heaven, and from it we await a Savior, the Lord Jesus Christ, 21 who will transform our lowly body to be like his glorious body, by the power that enables him even to subject all things to himself."
                       },
                       {
                           "reference":  "Hebrews 11:8-10",
                           "text":  "By faith Abraham, when called to go to a place he would later receive as his inheritance, obeyed and went, even though he did not know where he was going. 9 By faith he made his home in the promised land like a stranger in a foreign country; he lived in tents, as did Isaac and Jacob, who were heirs with him of the same promise. 10 For he was looking forward to the city with foundations, whose architect and builder is God."
                       },
                       {
                           "reference":  "Hebrews 11:13-16",
                           "text":  "All these people were still living by faith when they died. They did not receive the things promised; they only saw them and welcomed them from a distance, admitting that they were foreigners and strangers on earth. 14 People who say such things show that they are looking for a country of their own. 15 If they had been thinking of the country they had left, they would have had opportunity to return.16 Instead, they were longing for a better country—a heavenly one. 16Therefore God is not ashamed to be called their God, for he has prepared a city for them."
                       },
                       {
                           "reference":  "Hebrews 13:14",
                           "text":  "For here we have no lasting city, but we seek the city that is to come."
                       }
                   ]
    },
    {
        "id":  41,
        "number":  41,
        "statement":  "Made Rich",
        "declaration":  "I am Made Rich",
        "stone":  "Silver coin",
        "image":  "Made Rich - Silver Coin .png",
        "imagePath":  "assets/gems/gem-41.png",
        "verseCount":  19,
        "verses":  [
                       {
                           "reference":  "Psalm 119:72",
                           "text":  "The law of your mouth is better to me than thousands of gold and silver pieces."
                       },
                       {
                           "reference":  "Proverbs 3:13-16",
                           "text":  "Blessed is the one who finds wisdom, and the one who gets understanding,\n14 for the gain from her is better than gain from silver and her profit better than gold.\n15 She is more precious than jewels, and nothing you desire can compare with her.\n16 Long life is in her right hand; in her left hand are riches and honor."
                       },
                       {
                           "reference":  "Proverbs 11:4",
                           "text":  "Riches do not profit in the day of wrath, but righteousness delivers from death."
                       },
                       {
                           "reference":  "Matthew 6:19-21",
                           "text":  "“Do not lay up for yourselves treasures on earth, where moth and rust destroy and where thieves break in and steal, 20 but lay up for yourselves treasures in heaven, where neither moth nor rust destroys and where thieves do not break in and steal. 21 For where your treasure is, there your heart will be also."
                       },
                       {
                           "reference":  "Matthew 13:44-46",
                           "text":  "“The kingdom of heaven is like treasure hidden in a field, which a man found and covered up. Then in his joy he goes and sells all that he has and buys that field. 45 “Again, the kingdom of heaven is like a merchant in search of fine pearls, 46 who, on finding one pearl of great value, went and sold all that he had and bought it."
                       },
                       {
                           "reference":  "Luke 12:13-21",
                           "text":  "Someone in the crowd said to him, “Teacher, tell my brother to divide the inheritance with me.” 14 But he said to him, “Man, who made me a judge or arbitrator over you?” 15 And he said to them, “Take care, and be on your guard against all covetousness, for one\u0027s life does not consist in the abundance of his possessions.”16 And he told them a parable, saying, “The land of a rich man produced plentifully,17 and he thought to himself, ‘What shall I do, for I have nowhere to store my crops?’18 And he said, ‘I will do this: I will tear down my barns and build larger ones, and there I will store all my grain and my goods. 19 And I will say to my soul, “Soul, you have ample goods laid up for many years; relax, eat, drink, be merry.”’ 20 But God said to him, ‘Fool! This night your soul is required of you, and the things you have prepared, whose will they be?’ 21 So is the one who lays up treasure for himself and is not rich toward God.”"
                       },
                       {
                           "reference":  "Luke 16:10-13",
                           "text":  "“One who is faithful in a very little is also faithful in much, and one who is dishonest in a very little is also dishonest in much. 11 If then you have not been faithful in the unrighteous wealth, who will entrust to you the true riches? 12 And if you have not been faithful in that which is another\u0027s, who will give you that which is your own?13 No servant can serve two masters, for either he will hate the one and love the other, or he will be devoted to the one and despise the other. You cannot serve God and money.”"
                       },
                       {
                           "reference":  "Romans 2:4",
                           "text":  "Or do you presume on the riches of his kindness and forbearance and patience, not knowing that God\u0027s kindness is meant to lead you to repentance?"
                       },
                       {
                           "reference":  "Romans 9:22-23",
                           "text":  "What if God, desiring to show his wrath and to make known his power, has endured with much patience vessels of wrath prepared for destruction,23 in order to make known the riches of his glory for vessels of mercy, which he has prepared beforehand for glory—"
                       },
                       {
                           "reference":  "Romans 10:11-13",
                           "text":  "For the Scripture says, “Everyone who believes in him will not be put to shame.” 12 For there is no distinction between Jew and Greek; for the same Lord is Lord of all, bestowing his riches on all who call on him. 13 For “everyone who calls on the name of the Lord will be saved.”"
                       },
                       {
                           "reference":  "Romans 11:33",
                           "text":  "Oh, the depth of the riches and wisdom and knowledge of God! How unsearchable are his judgments and how inscrutable his ways!\n34 “For who has known the mind of the Lord,\nor who has been his counselor?”\n35 “Or who has given a gift to him\nthat he might be repaid?”\n36 For from him and through him and to him are all things. To him be glory forever. Amen."
                       },
                       {
                           "reference":  "2 Corinthians 8:1-15",
                           "text":  "We want you to know, brothers, about the grace of God that has been given among the churches of Macedonia, 2 for in a severe test of affliction, their abundance of joy and their extreme poverty have overflowed in a wealth of generosity on their part. 3 For they gave according to their means, as I can testify, and beyond their means, of their own accord, 4 begging us earnestly for the favor of taking part in the relief of the saints— 5 and this, not as we expected, but they gave themselves first to the Lord and then by the will of God to us. 6 Accordingly, we urged Titus that as he had started, so he should complete among you this act of grace. 7 But as you excel in everything—in faith, in speech, in knowledge, in all earnestness, and in our love for you—see that you excel in this act of grace also.\n8 I say this not as a command, but to prove by the earnestness of others that your love also is genuine. 9 For you know the grace of our Lord Jesus Christ, that though he was rich, yet for your sake he became poor, so that you by his poverty might become rich. 10 And in this matter I give my judgment: this benefits you, who a year ago started not only to do this work but also to desire to do it. 11 So now finish doing it as well, so that your readiness in desiring it may be matched by your completing it out of what you have. 12 For if the readiness is there, it is acceptable according to what a person has, not according to what he does not have. 13 For I do not mean that others should be eased and you burdened, but that as a matter of fairness 14 your abundance at the present time should supply their need, so that their abundance may supply your need, that there may be fairness. 15 As it is written, “Whoever gathered much had nothing left over, and whoever gathered little had no lack.”"
                       },
                       {
                           "reference":  "Ephesians 1:3-14",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ, who has blessed us in Christ with every spiritual blessing in the heavenly places, 4 even as he chose us in him before the foundation of the world, that we should be holy and blameless before him. In love 5 he predestined us for adoption to himself as sons through Jesus Christ, according to the purpose of his will, 6 to the praise of his glorious grace, with which he has blessed us in the Beloved. 7 In him we have redemption through his blood, the forgiveness of our trespasses, according to the riches of his grace,8 which he lavished upon us, in all wisdom and insight 9 making known to us the mystery of his will, according to his purpose, which he set forth in Christ 10 as a plan for the fullness of time, to unite all things in Christ, things in heaven and things on earth in him. 11 In him we have obtained an inheritance, having been predestined according to the purpose of him who works all things according to the counsel of his will, 12 so that we who were the first to hope in Christ might be to the praise of his glory. 13 In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit, 14 who is the guarantee of our inheritance until we acquire possession of it, to the praise of his glory."
                       },
                       {
                           "reference":  "Ephesians 2:4-7",
                           "text":  "But God, being rich in mercy, because of the great love with which he loved us, 5 even when we were dead in our trespasses, made us alive together with Christ—by grace you have been saved— 6 and raised us up with him and seated us with him in the heavenly places in Christ Jesus, 7 so that in the coming ages he might show the immeasurable riches of his grace in kindness toward us in Christ Jesus."
                       },
                       {
                           "reference":  "Ephesians 3:8-10",
                           "text":  "To me, though I am the very least of all the saints, this grace was given, to preach to the Gentiles the unsearchable riches of Christ, 9 and to bring to light for everyone what is the plan of the mystery hidden for ages in God, who created all things, 10 so that through the church the manifold wisdom of God might now be made known to the rulers and authorities in the heavenly places."
                       },
                       {
                           "reference":  "Ephesians 3:14-19",
                           "text":  "For this reason I bow my knees before the Father, 15 from whom every family in heaven and on earth is named, 16 that according to the riches of his glory he may grant you to be strengthened with power through his Spirit in your inner being, 17 so that Christ may dwell in your hearts through faith—that you, being rooted and grounded in love, 18 may have strength to comprehend with all the saints what is the breadth and length and height and depth, 19 and to know the love of Christ that surpasses knowledge, that you may be filled with all the fullness of God."
                       },
                       {
                           "reference":  "Colossians 2:1-3",
                           "text":  "For I want you to know how great a struggle I have for you and for those at Laodicea and for all who have not seen me face to face, 2 that their hearts may be encouraged, being knit together in love, to reach all the riches of full assurance of understanding and the knowledge of God\u0027s mystery, which is Christ, 3 in whom are hidden all the treasures of wisdom and knowledge."
                       },
                       {
                           "reference":  "1 Timothy 6:17-19",
                           "text":  "As for the rich in this present age, charge them not to be haughty, nor to set their hopes on the uncertainty of riches, but on God, who richly provides us with everything to enjoy. 18 They are to do good, to be rich in good works, to be generous and ready to share, 19 thus storing up treasure for themselves as a good foundation for the future, so that they may take hold of that which is truly life."
                       },
                       {
                           "reference":  "James 2:1-7",
                           "text":  "My brothers, show no partiality as you hold the faith in our Lord Jesus Christ, the Lord of glory. 2 For if a man wearing a gold ring and fine clothing comes into your assembly, and a poor man in shabby clothing also comes in, 3 and if you pay attention to the one who wears the fine clothing and say, “You sit here in a good place,” while you say to the poor man, “You stand over there,” or, “Sit down at my feet,” 4 have you not then made distinctions among yourselves and become judges with evil thoughts? 5 Listen, my beloved brothers, has not God chosen those who are poor in the world to be rich in faith and heirs of the kingdom, which he has promised to those who love him? 6 But you have dishonored the poor man. Are not the rich the ones who oppress you, and the ones who drag you into court? 7 Are they not the ones who blaspheme the honorable name by which you were called?"
                       }
                   ]
    },
    {
        "id":  42,
        "number":  42,
        "statement":  "Provided for",
        "declaration":  "I am Provided for",
        "stone":  "Peacock Tourmaline",
        "image":  "Provided for - Peacock Tourmaline.png",
        "imagePath":  "assets/gems/gem-42.png",
        "verseCount":  26,
        "verses":  [
                       {
                           "reference":  "Psalm 23",
                           "text":  "The Lord is my shepherd; I shall not want.\n2 He makes me lie down in green pastures. He leads me beside still waters.\n3 He restores my soul. He leads me in paths of righteousness for his name\u0027s sake.\n4 Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.\n5 You prepare a table before me in the presence of my enemies; you anoint my head with oil; my cup overflows.\n6 Surely goodness and mercy shall follow me all the days of my life, and I shall dwell in the house of the Lord forever."
                       },
                       {
                           "reference":  "Psalm 34:9-10",
                           "text":  "Oh, fear the Lord, you his saints, for those who fear him have no lack!\n10 The young lions suffer want and hunger; but those who seek the Lord lack no good thing."
                       },
                       {
                           "reference":  "Psalm 35:27",
                           "text":  "Let those who delight in my righteousness shout for joy and be glad and say evermore, “Great is the Lord, who delights in the welfare of his servant!”"
                       },
                       {
                           "reference":  "Psalm 37:3-4",
                           "text":  "Trust in the Lord and do good; dwell in the land and befriend faithfulness. 4 Delight yourself in the Lord, and he will give you the desires of your heart."
                       },
                       {
                           "reference":  "Psalm 37:18-19, 25-26",
                           "text":  "The Lord knows the days of the blameless, and their heritage will remain forever;\n19 they are not put to shame in evil times; in the days of famine, they have abundance…\nI have been young, and now am old, yet I have not seen the righteous forsaken or his children begging for bread. 26 He is ever lending generously, and his children become a blessing."
                       },
                       {
                           "reference":  "Psalm 81:10",
                           "text":  "I am the Lord your God, who brought you up out of the land of Egypt. Open your mouth wide, and I will fill it."
                       },
                       {
                           "reference":  "Psalm 111:5",
                           "text":  "He provides food for those who fear him; he remembers his covenant forever."
                       },
                       {
                           "reference":  "Psalm 127:2",
                           "text":  "It is in vain that you rise up early and go late to rest, eating the bread of anxious toil; for he gives to his beloved sleep."
                       },
                       {
                           "reference":  "Proverbs 3:5-6, 9-10",
                           "text":  "Trust in the Lord with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths…\nHonor the Lord with your wealth and with the firstfruits of all your produce;\n10 then your barns will be filled with plenty, and your vats will be bursting with wine."
                       },
                       {
                           "reference":  "Proverbs 10:22",
                           "text":  "The blessing of the Lord makes rich, and he adds no sorrow with it."
                       },
                       {
                           "reference":  "Malachi 3:10",
                           "text":  "Bring the full tithe into the storehouse, that there may be food in my house. And thereby put me to the test, says the Lord of hosts, if I will not open the windows of heaven for you and pour down for you a blessing until there is no more need."
                       },
                       {
                           "reference":  "Matthew 6:25-33",
                           "text":  "“Therefore, I tell you, do not be anxious about your life, what you will eat or what you will drink, nor about your body, what you will put on. Is not life more than food, and the body more than clothing? 26 Look at the birds of the air: they neither sow nor reap nor gather into barns, and yet your heavenly Father feeds them. Are you not of more value than they? 27 And which of you by being anxious can add a single hour to his span of life? 28 And why are you anxious about clothing? Consider the lilies of the field, how they grow: they neither toil nor spin, 29 yet I tell you, even Solomon in all his glory was not arrayed like one of these. 30 But if God so clothes the grass of the field, which today is alive and tomorrow is thrown into the oven, will he not much more clothe you, O you of little faith? 31 Therefore do not be anxious, saying, ‘What shall we eat?’ or ‘What shall we drink?’ or ‘What shall we wear?’ 32 For the Gentiles seek after all these things, and your heavenly Father knows that you need them all.33 But seek first the kingdom of God and his righteousness, and all these things will be added to you."
                       },
                       {
                           "reference":  "Matthew 7:7-11",
                           "text":  "“Ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you. 8 For everyone who asks receives, and the one who seeks finds, and to the one who knocks it will be opened. 9 Or which one of you, if his son asks him for bread, will give him a stone? 10 Or if he asks for a fish, will give him a serpent? 11 If you then, who are evil, know how to give good gifts to your children, how much more will your Father who is in heaven give good things to those who ask him!"
                       },
                       {
                           "reference":  "Luke 12:4-7",
                           "text":  "“I tell you, my friends, do not fear those who kill the body, and after that have nothing more that they can do. 5 But I will warn you whom to fear: fear him who, after he has killed, has authority to cast into hell. Yes, I tell you, fear him! 6 Are not five sparrows sold for two pennies? And not one of them is forgotten before God. 7 Why, even the hairs of your head are all numbered. Fear not; you are of more value than many sparrows."
                       },
                       {
                           "reference":  "Romans 8:31-32",
                           "text":  "What then shall we say to these things? If God is for us, who can be against us? 32 He who did not spare his own Son but gave him up for us all, how will he not also with him graciously give us all things?"
                       },
                       {
                           "reference":  "1 Corinthians 10:13",
                           "text":  "No temptation has overtaken you that is not common to man. God is faithful, and he will not let you be tempted beyond your ability, but with the temptation he will also provide the way of escape, that you may be able to endure it."
                       },
                       {
                           "reference":  "2 Corinthians 9:8-12",
                           "text":  "And God is able to make all grace abound to you, so that having all sufficiency in all things at all times, you may abound in every good work. 9 As it is written, “He has distributed freely, he has given to the poor; his righteousness endures forever.” 10 He who supplies seed to the sower and bread for food will supply and multiply your seed for sowing and increase the harvest of your righteousness. 11 You will be enriched in every way to be generous in every way, which through us will produce thanksgiving to God. 12 For the ministry of this service is not only supplying the needs of the saints but is also overflowing in many thanksgivings to God."
                       },
                       {
                           "reference":  "Philippians 4:6-7",
                           "text":  "Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. 7 And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus."
                       },
                       {
                           "reference":  "Philippians 4:11-13",
                           "text":  "Not that I am speaking of being in need, for I have learned in whatever situation I am to be content. I know how to be brought low, and I know how to abound. In any and every circumstance, I have learned the secret of facing plenty and hunger, abundance and need. 13 I can do all things through him who strengthens me."
                       },
                       {
                           "reference":  "Philippians 4:19",
                           "text":  "And my God will supply every need of yours according to his riches in glory in Christ Jesus."
                       },
                       {
                           "reference":  "Hebrews 4:15-16",
                           "text":  "For we do not have a high priest who is unable to sympathize with our weaknesses, but one who in every respect has been tempted as we are, yet without sin. 16 Let us then with confidence draw near to the throne of grace, that we may receive mercy and find grace to help in time of need."
                       },
                       {
                           "reference":  "Hebrews 13:5-6",
                           "text":  "Keep your life free from love of money, and be content with what you have, for he has said, “I will never leave you nor forsake you.”6 So we can confidently say, “The Lord is my helper; I will not fear; what can man do to me?”"
                       },
                       {
                           "reference":  "James 1:5-8",
                           "text":  "If any of you lacks wisdom, let him ask God, who gives generously to all without reproach, and it will be given him. 6 But let him ask in faith, with no doubting, for the one who doubts is like a wave of the sea that is driven and tossed by the wind.7 For that person must not suppose that he will receive anything from the Lord; 8 he is a double-minded man, unstable in all his ways."
                       },
                       {
                           "reference":  "James 4:2-4",
                           "text":  "You desire and do not have, so you murder. You covet and cannot obtain, so you fight and quarrel. You do not have, because you do not ask. 3 You ask and do not receive, because you ask wrongly, to spend it on your passions. 4 You adulterous people! Do you not know that friendship with the world is enmity with God? Therefore, whoever wishes to be a friend of the world makes himself an enemy of God."
                       },
                       {
                           "reference":  "1 Peter 5:6-11",
                           "text":  "Humble yourselves, therefore, under the mighty hand of God so that at the proper time he may exalt you, 7 casting all your anxieties on him, because he cares for you. 8 Be sober-minded; be watchful. Your adversary the devil prowls around like a roaring lion, seeking someone to devour.9 Resist him, firm in your faith, knowing that the same kinds of suffering are being experienced by your brotherhood throughout the world. 10 And after you have suffered a little while, the God of all grace, who has called you to his eternal glory in Christ, will himself restore, confirm, strengthen, and establish you. 11 To him be the dominion forever and ever. Amen."
                       },
                       {
                           "reference":  "2 Peter 1:3-4",
                           "text":  "His divine power has granted to us all things that pertain to life and godliness, through the knowledge of him who called us to his own glory and excellence, 4 by which he has granted to us his precious and very great promises, so that through them you may become partakers of the divine nature, having escaped from the corruption that is in the world because of sinful desire."
                       }
                   ]
    },
    {
        "id":  43,
        "number":  43,
        "statement":  "Trusting",
        "declaration":  "I am Trusting",
        "stone":  "Tourmaline",
        "image":  "Trusting - Tourmaline.png",
        "imagePath":  "assets/gems/gem-43.png",
        "verseCount":  25,
        "verses":  [
                       {
                           "reference":  "Psalm 4:5, 8",
                           "text":  "Offer right sacrifices, and put your trust in the Lord…\nIn peace I will both lie down and sleep; for you alone, O Lord, make me dwell in safety."
                       },
                       {
                           "reference":  "Psalm 9:10",
                           "text":  "And those who know your name put their trust in you, for you, O Lord, have not forsaken those who seek you."
                       },
                       {
                           "reference":  "Psalm 13:5",
                           "text":  "But I have trusted in your steadfast love; my heart shall rejoice in your salvation."
                       },
                       {
                           "reference":  "Psalm 20:7",
                           "text":  "Some trust in chariots and some in horses, but we trust in the name of the Lord our God."
                       },
                       {
                           "reference":  "Psalm 22:1-5",
                           "text":  "My God, my God, why have you forsaken me? Why are you so far from saving me, from the words of my groaning? 2 O my God, I cry by day, but you do not answer, and by night, but I find no rest.\n3 Yet you are holy, enthroned on the praises of Israel.\n4 In you our fathers trusted; they trusted, and you delivered them.\n5 To you they cried and were rescued; in you they trusted and were not put to shame."
                       },
                       {
                           "reference":  "Psalm 28:7",
                           "text":  "The Lord is my strength and my shield; in him my heart trusts, and I am helped; my heart exults, and with my song I give thanks to him."
                       },
                       {
                           "reference":  "Psalm 32:10",
                           "text":  "Many are the sorrows of the wicked, but steadfast love surrounds the one who trusts in the Lord."
                       },
                       {
                           "reference":  "Psalm 37:4-6",
                           "text":  "Delight yourself in the Lord, and he will give you the desires of your heart. Commit your way to the Lord; trust in him, and he will act. He will bring forth your righteousness as the light, and your justice as the noonday."
                       },
                       {
                           "reference":  "Psalm 40:4",
                           "text":  "Blessed is the man who makes the Lord his trust, who does not turn to the proud, to those who go astray after a lie!"
                       },
                       {
                           "reference":  "Psalm 56:3-4",
                           "text":  "When I am afraid, I put my trust in you. In God, whose word I praise, in God I trust; I shall not be afraid. What can flesh do to me?"
                       },
                       {
                           "reference":  "Psalm 62:8",
                           "text":  "Trust in him at all times, O people; pour out your heart before him; God is a refuge for us."
                       },
                       {
                           "reference":  "Psalm 84:11-12",
                           "text":  "For the Lord God is a sun and shield; the Lord bestows favor and honor. No good thing does he withhold from those who walk uprightly. O Lord of hosts blessed is the one who trusts in you!"
                       },
                       {
                           "reference":  "Psalm 91",
                           "text":  "He who dwells in the shelter of the Most High will abide in the shadow of the Almighty.\n2 I will say to the Lord, “My refuge and my fortress, my God, in whom I trust.”\n3 For he will deliver you from the snare of the fowler and from the deadly pestilence.\n4 He will cover you with his pinions, and under his wings you will find refuge; his faithfulness is a shield and buckler.\n5 You will not fear the terror of the night, nor the arrow that flies by day,\n6 nor the pestilence that stalks in darkness, nor the destruction that wastes at noonday.\n7 A thousand may fall at your side, ten thousand at your right hand, but it will not come near you.\n8 You will only look with your eyes and see the recompense of the wicked.\n9 Because you have made the Lord your dwelling place— the Most High, who is my refuge —\n10 no evil shall be allowed to befall you, no plague come near your tent.\n11 For he will command his angels concerning you to guard you in all your ways.\n12 On their hands they will bear you up; lest you strike your foot against a stone.\n13 You will tread on the lion and the adder; the young lion and the serpent you will trample underfoot.\n14 “Because he holds fast to me in love, I will deliver him; I will protect him, because he knows my name.\n15 When he calls to me, I will answer him; I will be with him in trouble; I will rescue him and honor him.\n16 With long life I will satisfy him and show him my salvation.”"
                       },
                       {
                           "reference":  "Psalm 112:6-7",
                           "text":  "For the righteous will never be moved; he will be remembered forever.\n7 He is not afraid of bad news; his heart is firm, trusting in the Lord."
                       },
                       {
                           "reference":  "Psalm 118:5-9",
                           "text":  "Out of my distress I called on the Lord; the Lord answered me and set me free.\n6 The Lord is on my side; I will not fear. What can man do to me?\n7 The Lord is on my side as my helper; I shall look in triumph on those who hate me.\n8 It is better to take refuge in the Lord than to trust in man.\n9 It is better to take refuge in the Lord than to trust in princes."
                       },
                       {
                           "reference":  "Psalm 143:8",
                           "text":  "Let me hear in the morning of your steadfast love, for in you I trust.\nMake me know the way I should go, for to you I lift up my soul."
                       },
                       {
                           "reference":  "Proverbs 3:5-6",
                           "text":  "Trust in the Lord with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths."
                       },
                       {
                           "reference":  "Proverbs 16:20",
                           "text":  "Whoever gives thought to the word will discover good and blessed is he who trusts in the Lord."
                       },
                       {
                           "reference":  "Proverbs 29:25",
                           "text":  "The fear of man lays a snare, but whoever trusts in the Lord is safe."
                       },
                       {
                           "reference":  "Isaiah 12:2",
                           "text":  "“Behold, God is my salvation; I will trust and will not be afraid; for the Lord God is my strength and my song, and he has become my salvation.”"
                       },
                       {
                           "reference":  "Isaiah 26:3-4",
                           "text":  "You keep him in perfect peace whose mind is stayed on you, because he trusts in you.\n4 Trust in the Lord forever, for the Lord God is an everlasting rock."
                       },
                       {
                           "reference":  "Jeremiah 17:7-8",
                           "text":  "“Blessed is the man who trusts in the Lord, whose trust is the Lord. He is like a tree planted by water, that sends out its roots by the stream, and does not fear when heat comes, for its leaves remain green, and is not anxious in the year of drought, for it does not cease to bear fruit.”"
                       },
                       {
                           "reference":  "Romans 8:28",
                           "text":  "And we know that for those who love God all things work together for good, for those who are called according to his purpose."
                       },
                       {
                           "reference":  "Philippians 4:6-7",
                           "text":  "Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus."
                       },
                       {
                           "reference":  "Matthew 6:24-34",
                           "text":  "“Therefore I tell you, do not be anxious about your life, what you will eat or what you will drink, nor about your body, what you will put on. Is not life more than food, and the body more than clothing? 26 Look at the birds of the air: they neither sow nor reap nor gather into barns, and yet your heavenly Father feeds them. Are you not of more value than they? 27 And which of you by being anxious can add a single hour to his span of life? 28 And why are you anxious about clothing? Consider the lilies of the field, how they grow: they neither toil nor spin, 29 yet I tell you, even Solomon in all his glory was not arrayed like one of these. 30 But if God so clothes the grass of the field, which today is alive and tomorrow is thrown into the oven, will he not much more clothe you, O you of little faith? 31 Therefore do not be anxious, saying, ‘What shall we eat?’ or ‘What shall we drink?’ or ‘What shall we wear?’ 32 For the Gentiles seek after all these things, and your heavenly Father knows that you need them all. 33 But seek first the kingdom of God and his righteousness, and all these things will be added to you. 34 “Therefore, do not be anxious about tomorrow, for tomorrow will be anxious for itself. Sufficient for the day is its own trouble."
                       }
                   ]
    },
    {
        "id":  44,
        "number":  44,
        "statement":  "Hidden, Refuge",
        "declaration":  "I am Hidden in Christ / God is my Refuge",
        "stone":  "Hiddenite",
        "image":  "Hidden - Hiddenite.png",
        "imagePath":  "assets/gems/gem-44.png",
        "verseCount":  10,
        "verses":  [
                       {
                           "reference":  "Psalm 16:1",
                           "text":  "Preserve me, O God, for in you I take refuge. 2 I say to the Lord, “You are my Lord; I have no good apart from you.”"
                       },
                       {
                           "reference":  "Psalm 17:6-9",
                           "text":  "I call upon you, for you will answer me, O God; incline your ear to me; hear my words. 7 Wondrously show your steadfast love, O Savior of those who seek refuge from their adversaries at your right hand. 8 Keep me as the apple of your eye; hide me in the shadow of your wings, 9 from the wicked who do me violence, my deadly enemies who surround me."
                       },
                       {
                           "reference":  "Psalm 18:30",
                           "text":  "This God, his way is perfect; the word of the Lord proves true; he is a shield for all those who take refuge in him."
                       },
                       {
                           "reference":  "Psalm 27",
                           "text":  "The Lord is my light and my salvation; whom shall I fear?\nThe Lord is the stronghold of my life; of whom shall I be afraid?\n2 When evildoers assail me to eat up my flesh,\nmy adversaries and foes, it is they who stumble and fall.\n3 Though an army encamp against me, my heart shall not fear;\nthough war arise against me, yet I will be confident.\n4 One thing have I asked of the Lord, that will I seek after:\nthat I may dwell in the house of the Lord all the days of my life,\nto gaze upon the beauty of the Lord and to inquire in his temple.\n5 For he will hide me in his shelter in the day of trouble;\nhe will conceal me under the cover of his tent; he will lift me high upon a rock.\n6 And now my head shall be lifted up above my enemies all around me,\nand I will offer in his tent sacrifices with shouts of joy; I will sing and make melody to the Lord.\n7 Hear, O Lord, when I cry aloud; be gracious to me and answer me!\n8 You have said, “Seek my face. My heart says to you, “Your face, Lord, do I seek.”\n9 Hide not your face from me. Turn not your servant away in anger,\nO you who have been my help. Cast me not off; forsake me not, O God of my salvation!\n10 For my father and my mother have forsaken me, but the Lord will take me in.\n11 Teach me your way, O Lord, and lead me on a level path because of my enemies.\n12 Give me not up to the will of my adversaries; for false witnesses have risen against me,\nand they breathe out violence.\n13 I believe that I shall look upon the goodness of the Lord in the land of the living!\n14 Wait for the Lord; be strong, and let your heart take courage; wait for the Lord!"
                       },
                       {
                           "reference":  "Psalm 32:7",
                           "text":  "You are a hiding place for me; you preserve me from trouble; you surround me with shouts of deliverance."
                       },
                       {
                           "reference":  "Psalm 46:1, 10-11",
                           "text":  "God is our refuge and strength, a very present help in trouble… “Be still, and know that I am God. I will be exalted among the nations, I will be exalted in the earth!” The Lord of hosts is with us; the God of Jacob is our fortress."
                       },
                       {
                           "reference":  "Psalm 62:5-8",
                           "text":  "For God alone, O my soul, wait in silence, for my hope is from him.\n6 He only is my rock and my salvation, my fortress; I shall not be shaken.\n7 On God rests my salvation and my glory; my mighty rock, my refuge is God.\n8 Trust in him at all times, O people; pour out your heart before him; God is a refuge for us."
                       },
                       {
                           "reference":  "Psalm 91",
                           "text":  "He who dwells in the shelter of the Most High will abide in the shadow of the Almighty.\n2 I will say to the Lord, “My refuge and my fortress, my God, in whom I trust.”\n3 For he will deliver you from the snare of the fowler and from the deadly pestilence.\n4 He will cover you with his pinions, and under his wings you will find refuge; his faithfulness is a shield and buckler.\n5 You will not fear the terror of the night, nor the arrow that flies by day,\n6 nor the pestilence that stalks in darkness, nor the destruction that wastes at noonday.\n7 A thousand may fall at your side, ten thousand at your right hand, but it will not come near you.\n8 You will only look with your eyes and see the recompense of the wicked.\n9 Because you have made the Lord your dwelling place— the Most High, who is my refuge—\n10 no evil shall be allowed to befall you, no plague come near your tent.\n11 For he will command his angels concerning you to guard you in all your ways.\n12 On their hands they will bear you up, lest you strike your foot against a stone.\n13 You will tread on the lion and the adder; the young lion and the serpent you will trample underfoot.\n14 “Because he holds fast to me in love, I will deliver him; I will protect him, because he knows my name.\n15 When he calls to me, I will answer him; I will be with him in trouble; I will rescue him and honor him.\n16 With long life I will satisfy him and show him my salvation.”"
                       },
                       {
                           "reference":  "Proverbs 18:10",
                           "text":  "The name of the Lord is a strong tower; the righteous man runs into it and is safe."
                       },
                       {
                           "reference":  "Colossians 3:1-4",
                           "text":  "Since, then, you have been raised with Christ, set your hearts on things above, where Christ is, seated at the right hand of God. 2 Set your minds on things above, not on earthly things. 3 For you died, and your life is now hidden with Christ in God. 4 When Christ, who is your life, appears, then you also will appear with him in glory."
                       }
                   ]
    },
    {
        "id":  45,
        "number":  45,
        "statement":  "Faith Filled, Believing",
        "declaration":  "I am Faith Filled / Believing",
        "stone":  "Gold Bar",
        "image":  "Faith Filled - Gold Bar.png",
        "imagePath":  "assets/gems/gem-45.png",
        "verseCount":  27,
        "verses":  [
                       {
                           "reference":  "Matthew 9:20-22 — A Bleeding Woman Healed",
                           "text":  "And behold, a woman who had suffered from a discharge of blood for twelve years came up behind him and touched the fringe of his garment, 21 for she said to herself, “If I only touch his garment, I will be made well.” 22 Jesus turned, and seeing her he said, “Take heart, daughter; your faith has made you well.” And instantly the woman was made well."
                       },
                       {
                           "reference":  "Matthew 17:19-21 — Jesus Heals a Boy with a Demon",
                           "text":  "Then the disciples came to Jesus privately and said, “Why could we not cast it out?” 20 He said to them, “Because of your little faith. For truly, I say to you, if you have faith like a grain of mustard seed, you will say to this mountain, ‘Move from here to there,’ and it will move, and nothing will be impossible for you.”"
                       },
                       {
                           "reference":  "Matthew 21:18-22 — Jesus Curses the Fig Tree",
                           "text":  "In the morning, as he was returning to the city, he became hungry. 19 And seeing a fig tree by the wayside, he went to it and found nothing on it but only leaves. And he said to it, “May no fruit ever come from you again!” And the fig tree withered at once. 20 When the disciples saw it, they marveled, saying, “How did the fig tree wither at once?”21 And Jesus answered them, “Truly, I say to you, if you have faith and do not doubt, you will not only do what has been done to the fig tree, but even if you say to this mountain, ‘Be taken up and thrown into the sea,’ it will happen. 22 And whatever you ask in prayer, you will receive, if you have faith.”"
                       },
                       {
                           "reference":  "Mark 9:17-29 — Jesus Heals a Boy with an Unclean Spirit",
                           "text":  "17 And someone from the crowd answered him, “Teacher, I brought my son to you, for he has a spirit that makes him mute. 18 And whenever it seizes him, it throws him down, and he foams and grinds his teeth and becomes rigid. So I asked your disciples to cast it out, and they were not able.” 19 And he answered them, “O faithless generation, how long am I to be with you? How long am I to bear with you? Bring him to me.” 20 And they brought the boy to him. And when the spirit saw him, immediately it convulsed the boy, and he fell on the ground and rolled about, foaming at the mouth. 21 And Jesus asked his father, “How long has this been happening to him?” And he said, “From childhood. 22 And it has often cast him into fire and into water, to destroy him. But if you can do anything, have compassion on us and help us.” 23 And Jesus said to him, “‘If you can’! All things are possible for one who believes.” 24 Immediately the father of the child cried out and said, “I believe; help my unbelief!” 25 And when Jesus saw that a crowd came running together, he rebuked the unclean spirit, saying to it, “You mute and deaf spirit, I command you, come out of him and never enter him again.” 26 And after crying out and convulsing him terribly, it came out, and the boy was like a corpse, so that most of them said, “He is dead.” 27 But Jesus took him by the hand and lifted him up, and he arose. 28 And when he had entered the house, his disciples asked him privately, “Why could we not cast it out?” 29 And he said to them, “This kind cannot be driven out by anything but prayer.”"
                       },
                       {
                           "reference":  "Mark 10:46-52 — Jesus Heals Blind Bartimaeus",
                           "text":  "And they came to Jericho. And as he was leaving Jericho with his disciples and a great crowd, Bartimaeus, a blind beggar, the son of Timaeus, was sitting by the roadside. 47 And when he heard that it was Jesus of Nazareth, he began to cry out and say, “Jesus, Son of David, have mercy on me!” 48 And many rebuked him, telling him to be silent. But he cried out all the more, “Son of David, have mercy on me!” 49 And Jesus stopped and said, “Call him.” And they called the blind man, saying to him, “Take heart. Get up; he is calling you.”50 And throwing off his cloak, he sprang up and came to Jesus. 51 And Jesus said to him, “What do you want me to do for you?” And the blind man said to him, “Rabbi, let me recover my sight.” 52 And Jesus said to him, “Go your way; your faith has made you well.” And immediately he recovered his sight and followed him on the way."
                       },
                       {
                           "reference":  "Luke 7:41-50 — A Sinful Woman Forgiven",
                           "text":  "One of the Pharisees asked him to eat with him, and he went into the Pharisee\u0027s house and reclined at table. 37 And behold, a woman of the city, who was a sinner, when she learned that he was reclining at table in the Pharisee\u0027s house, brought an alabaster flask of ointment, 38 and standing behind him at his feet, weeping, she began to wet his feet with her tears and wiped them with the hair of her head and kissed his feet and anointed them with the ointment. 39 Now when the Pharisee who had invited him saw this, he said to himself, “If this man were a prophet, he would have known who and what sort of woman this is who is touching him, for she is a sinner.” 40 And Jesus answering said to him, “Simon, I have something to say to you.” And he answered, “Say it, Teacher.” “A certain moneylender had two debtors. One owed five hundred denarii, and the other fifty. 42 When they could not pay, he cancelled the debt of both. Now which of them will love him more?” 43 Simon answered, “The one, I suppose, for whom he cancelled the larger debt.” And he said to him, “You have judged rightly.” 44 Then turning toward the woman he said to Simon, “Do you see this woman? I entered your house; you gave me no water for my feet, but she has wet my feet with her tears and wiped them with her hair. 45 You gave me no kiss, but from the time I came in she has not ceased to kiss my feet. 46 You did not anoint my head with oil, but she has anointed my feet with ointment. 47 Therefore I tell you, her sins, which are many, are forgiven—for she loved much. But he who is forgiven little, loves little.” 48 And he said to her, “Your sins are forgiven.” 49 Then those who were at table with him began to say among themselves, “Who is this, who even forgives sins?” 50 And he said to the woman, “Your faith has saved you; go in peace.”"
                       },
                       {
                           "reference":  "Luke 12:27-31 — Consider the Lilies",
                           "text":  "Consider the lilies, how they grow: they neither toil nor spin, yet I tell you, even Solomon in all his glory was not arrayed like one of these. 28 But if God so clothes the grass, which is alive in the field today, and tomorrow is thrown into the oven, how much more will he clothe you, O you of little faith! 29 And do not seek what you are to eat and what you are to drink, nor be worried. 30 For all the nations of the world seek after these things, and your Father knows that you need them. 31 Instead, seek his kingdom, and these things will be added to you."
                       },
                       {
                           "reference":  "John 3:16",
                           "text":  "“For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life."
                       },
                       {
                           "reference":  "John 7:37-39",
                           "text":  "On the last day of the feast, the great day, Jesus stood up and cried out, “If anyone thirsts, let him come to me and drink. 38 Whoever believes in me, as the Scripture has said, ‘Out of his heart will flow rivers of living water.’” 39 Now this he said about the Spirit, whom those who believed in him were to receive, for as yet the Spirit had not been given, because Jesus was not yet glorified."
                       },
                       {
                           "reference":  "Romans 1:16-17",
                           "text":  "For I am not ashamed of the gospel, for it is the power of God for salvation to everyone who believes, to the Jew first and also to the Greek. 17 For in it the righteousness of God is revealed from faith for faith, as it is written, “The righteous shall live by faith.”"
                       },
                       {
                           "reference":  "Romans 4 — Abraham Justified by Faith",
                           "text":  "What then shall we say was gained by Abraham, our forefather according to the flesh?2 For if Abraham was justified by works, he has something to boast about, but not before God. 3 For what does the Scripture say? “Abraham believed God, and it was counted to him as righteousness.” 4 Now to the one who works, his wages are not counted as a gift but as his due. 5 And to the one who does not work but believes in him who justifies the ungodly, his faith is counted as righteousness, 6 just as David also speaks of the blessing of the one to whom God counts righteousness apart from works:\n7 “Blessed are those whose lawless deeds are forgiven, and whose sins are covered;\n8 blessed is the man against whom the Lord will not count his sin.”\n9 Is this blessing then only for the circumcised, or also for the uncircumcised? For we say that faith was counted to Abraham as righteousness. 10 How then was it counted to him? Was it before or after he had been circumcised? It was not after, but before he was circumcised. 11 He received the sign of circumcision as a seal of the righteousness that he had by faith while he was still uncircumcised. The purpose was to make him the father of all who believe without being circumcised, so that righteousness would be counted to them as well, 12 and to make him the father of the circumcised who are not merely circumcised but who also walk in the footsteps of the faith that our father Abraham had before he was circumcised. 13 For the promise to Abraham and his offspring that he would be heir of the world did not come through the law but through the righteousness of faith. 14 For if it is the adherents of the law who are to be the heirs, faith is null and the promise is void. 15 For the law brings wrath, but where there is no law there is no transgression.\n16 That is why it depends on faith, in order that the promise may rest on grace and be guaranteed to all his offspring—not only to the adherent of the law but also to the one who shares the faith of Abraham, who is the father of us all, 17 as it is written, “I have made you the father of many nations”—in the presence of the God in whom he believed, who gives life to the dead and calls into existence the things that do not exist. 18 In hope he believed against hope, that he should become the father of many nations, as he had been told, “So shall your offspring be.” 19 He did not weaken in faith when he considered his own body, which was as good as dead (since he was about a hundred years old), or when he considered the barrenness of Sarah\u0027s womb. 20 No unbelief made him waver concerning the promise of God, but he grew strong in his faith as he gave glory to God, 21 fully convinced that God was able to do what he had promised. 22 That is why his faith was “counted to him as righteousness.” 23 But the words “it was counted to him” were not written for his sake alone, 24 but for ours also. It will be counted to us who believe in him who raised from the dead Jesus our Lord, 25 who was delivered up for our trespasses and raised for our justification."
                       },
                       {
                           "reference":  "Romans 5:1-2",
                           "text":  "Therefore, since we have been justified by faith, we have peace with God through our Lord Jesus Christ. 2 Through him we have also obtained access by faith into this grace in which we stand, and we rejoice in hope of the glory of God."
                       },
                       {
                           "reference":  "Romans 10:5-17",
                           "text":  "For Moses writes about the righteousness that is based on the law, that the person who does the commandments shall live by them. 6 But the righteousness based on faith says, “Do not say in your heart, ‘Who will ascend into heaven?’” (that is, to bring Christ down) 7 “or ‘Who will descend into the abyss?’” (that is, to bring Christ up from the dead). 8 But what does it say? “The word is near you, in your mouth and in your heart” (that is, the word of faith that we proclaim); 9 because, if you confess with your mouth that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved. 10 For with the heart one believes and is justified, and with the mouth one confesses and is saved. 11 For the Scripture says, “Everyone who believes in him will not be put to shame.” 12 For there is no distinction between Jew and Greek; for the same Lord is Lord of all, bestowing his riches on all who call on him. 13 For “everyone who calls on the name of the Lord will be saved.” 14 How then will they call on him in whom they have not believed? And how are they to believe in him of whom they have never heard? And how are they to hear without someone preaching? 15 And how are they to preach unless they are sent? As it is written, “How beautiful are the feet of those who preach the good news!” 16 But they have not all obeyed the gospel. For Isaiah says, “Lord, who has believed what he has heard from us?” 17 So faith comes from hearing, and hearing through the word of Christ."
                       },
                       {
                           "reference":  "1 Corinthians 2:1-5",
                           "text":  "And I, when I came to you, brothers, did not come proclaiming to you the testimony of God with lofty speech or wisdom. 2 For I decided to know nothing among you except Jesus Christ and him crucified. 3 And I was with you in weakness and in fear and much trembling, 4 and my speech and my message were not in plausible words of wisdom, but in demonstration of the Spirit and of power, 5 so that your faith might not rest in the wisdom of men but in the power of God."
                       },
                       {
                           "reference":  "2 Corinthians 5:7",
                           "text":  "for we walk by faith, not by sight."
                       },
                       {
                           "reference":  "Galatians 2:16-21",
                           "text":  "yet we know that a person is not justified by works of the law but through faith in Jesus Christ, so we also have believed in Christ Jesus, in order to be justified by faith in Christ and not by works of the law, because by works of the law no one will be justified. 17 But if, in our endeavor to be justified in Christ, we too were found to be sinners, is Christ then a servant of sin? Certainly not! 18 For if I rebuild what I tore down, I prove myself to be a transgressor. 19 For through the law I died to the law, so that I might live to God. 20 I have been crucified with Christ. It is no longer I who live, but Christ who lives in me. And the life I now live in the flesh I live by faith in the Son of God, who loved me and gave himself for me. 21 I do not nullify the grace of God, for if righteousness were through the law, then Christ died for no purpose."
                       },
                       {
                           "reference":  "Ephesians 2:1-9",
                           "text":  "And you were dead in the trespasses and sins 2 in which you once walked, following the course of this world, following the prince of the power of the air, the spirit that is now at work in the sons of disobedience— 3 among whom we all once lived in the passions of our flesh, carrying out the desires of the flesh and the mind, and were by nature children of wrath, like the rest of mankind. 4 But God, being rich in mercy, because of the great love with which he loved us, 5 even when we were dead in our trespasses, made us alive together with Christ—by grace you have been saved— 6 and raised us up with him and seated us with him in the heavenly places in Christ Jesus, 7 so that in the coming ages he might show the immeasurable riches of his grace in kindness toward us in Christ Jesus. 8 For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, 9 not a result of works, so that no one may boast."
                       },
                       {
                           "reference":  "Ephesians 3:14-19",
                           "text":  "For this reason I bow my knees before the Father, 15 from whom every family in heaven and on earth is named, 16 that according to the riches of his glory he may grant you to be strengthened with power through his Spirit in your inner being, 17 so that Christ may dwell in your hearts through faith—that you, being rooted and grounded in love,18 may have strength to comprehend with all the saints what is the breadth and length and height and depth, 19 and to know the love of Christ that surpasses knowledge, that you may be filled with all the fullness of God."
                       },
                       {
                           "reference":  "Ephesians 6:16",
                           "text":  "In all circumstances take up the shield of faith, with which you can extinguish all the flaming darts of the evil one."
                       },
                       {
                           "reference":  "1 Timothy 6:12",
                           "text":  "Fight the good fight of the faith. Take hold of the eternal life to which you were called and about which you made the good confession in the presence of many witnesses."
                       },
                       {
                           "reference":  "Hebrews 10:19-23",
                           "text":  "Therefore, brothers, since we have confidence to enter the holy places by the blood of Jesus, 20 by the new and living way that he opened for us through the curtain, that is, through his flesh, 21 and since we have a great priest over the house of God, 22 let us draw near with a true heart in full assurance of faith, with our hearts sprinkled clean from an evil conscience and our bodies washed with pure water. 23 Let us hold fast the confession of our hope without wavering, for he who promised is faithful."
                       },
                       {
                           "reference":  "Hebrews 10:38-39",
                           "text":  "but my righteous one shall live by faith, and if he shrinks back, my soul has no pleasure in him.” 39 But we are not of those who shrink back and are destroyed, but of those who have faith and preserve their souls."
                       },
                       {
                           "reference":  "Hebrews 11",
                           "text":  "Now faith is the assurance of things hoped for, the conviction of things not seen.2 For by it the people of old received their commendation. 3 By faith we understand that the universe was created by the word of God, so that what is seen was not made out of things that are visible.\n4 By faith Abel offered to God a more acceptable sacrifice than Cain, through which he was commended as righteous, God commending him by accepting his gifts. And through his faith, though he died, he still speaks. 5 By faith Enoch was taken up so that he should not see death, and he was not found, because God had taken him. Now before he was taken he was commended as having pleased God. 6 And without faith it is impossible to please him, for whoever would draw near to God must believe that he exists and that he rewards those who seek him. 7 By faith Noah, being warned by God concerning events as yet unseen, in reverent fear constructed an ark for the saving of his household. By this he condemned the world and became an heir of the righteousness that comes by faith.\n8 By faith Abraham obeyed when he was called to go out to a place that he was to receive as an inheritance. And he went out, not knowing where he was going. 9 By faith he went to live in the land of promise, as in a foreign land, living in tents with Isaac and Jacob, heirs with him of the same promise. 10 For he was looking forward to the city that has foundations, whose designer and builder is God. 11 By faith Sarah herself received power to conceive, even when she was past the age, since she considered him faithful who had promised. 12 Therefore from one man, and him as good as dead, were born descendants as many as the stars of heaven and as many as the innumerable grains of sand by the seashore.\n13 These all died in faith, not having received the things promised, but having seen them and greeted them from afar, and having acknowledged that they were strangers and exiles on the earth. 14 For people who speak thus make it clear that they are seeking a homeland. 15 If they had been thinking of that land from which they had gone out, they would have had opportunity to return. 16 But as it is, they desire a better country, that is, a heavenly one. Therefore God is not ashamed to be called their God, for he has prepared for them a city.\n17 By faith Abraham, when he was tested, offered up Isaac, and he who had received the promises was in the act of offering up his only son, 18 of whom it was said, “Through Isaac shall your offspring be named.” 19 He considered that God was able even to raise him from the dead, from which, figuratively speaking, he did receive him back. 20 By faith Isaac invoked future blessings on Jacob and Esau. 21 By faith Jacob, when dying, blessed each of the sons of Joseph, bowing in worship over the head of his staff. 22 By faith Joseph, at the end of his life, made mention of the exodus of the Israelites and gave directions concerning his bones.\n23 By faith Moses, when he was born, was hidden for three months by his parents, because they saw that the child was beautiful, and they were not afraid of the king\u0027s edict. 24 By faith Moses, when he was grown up, refused to be called the son of Pharaoh\u0027s daughter, 25 choosing rather to be mistreated with the people of God than to enjoy the fleeting pleasures of sin. 26 He considered the reproach of Christ greater wealth than the treasures of Egypt, for he was looking to the reward. 27 By faith he left Egypt, not being afraid of the anger of the king, for he endured as seeing him who is invisible. 28 By faith he kept the Passover and sprinkled the blood, so that the Destroyer of the firstborn might not touch them.\n29 By faith the people crossed the Red Sea as on dry land, but the Egyptians, when they attempted to do the same, were drowned. 30 By faith the walls of Jericho fell down after they had been encircled for seven days. 31 By faith Rahab the prostitute did not perish with those who were disobedient, because she had given a friendly welcome to the spies.\n32 And what more shall I say? For time would fail me to tell of Gideon, Barak, Samson, Jephthah, of David and Samuel and the prophets— 33 who through faith conquered kingdoms, enforced justice, obtained promises, stopped the mouths of lions,34 quenched the power of fire, escaped the edge of the sword, were made strong out of weakness, became mighty in war, put foreign armies to flight. 35 Women received back their dead by resurrection. Some were tortured, refusing to accept release, so that they might rise again to a better life. 36 Others suffered mocking and flogging, and even chains and imprisonment. 37 They were stoned, they were sawn in two, they were killed with the sword. They went about in skins of sheep and goats, destitute, afflicted, mistreated— 38 of whom the world was not worthy—wandering about in deserts and mountains, and in dens and caves of the earth.\n39 And all these, though commended through their faith, did not receive what was promised, 40 since God had provided something better for us, that apart from us they should not be made perfect."
                       },
                       {
                           "reference":  "James 1:2-6",
                           "text":  "Count it all joy, my brothers, when you meet trials of various kinds, 3 for you know that the testing of your faith produces steadfastness. 4 And let steadfastness have its full effect, that you may be perfect and complete, lacking in nothing. 5 If any of you lacks wisdom, let him ask God, who gives generously to all without reproach, and it will be given him. 6 But let him ask in faith, with no doubting, for the one who doubts is like a wave of the sea that is driven and tossed by the wind."
                       },
                       {
                           "reference":  "James 2:14-26",
                           "text":  "What good is it, my brothers, if someone says he has faith but does not have works? Can that faith save him? 15 If a brother or sister is poorly clothed and lacking in daily food, 16 and one of you says to them, “Go in peace, be warmed and filled,” without giving them the things needed for the body, what good is that? 17 So also faith by itself, if it does not have works, is dead. 18 But someone will say, “You have faith and I have works.” Show me your faith apart from your works, and I will show you my faith by my works. 19 You believe that God is one; you do well. Even the demons believe—and shudder! 20 Do you want to be shown, you foolish person, that faith apart from works is useless? 21 Was not Abraham our father justified by works when he offered up his son Isaac on the altar? 22 You see that faith was active along with his works, and faith was completed by his works; 23 and the Scripture was fulfilled that says, “Abraham believed God, and it was counted to him as righteousness”—and he was called a friend of God. 24 You see that a person is justified by works and not by faith alone. 25 And in the same way was not also Rahab the prostitute justified by works when she received the messengers and sent them out by another way? 26 For as the body apart from the spirit is dead, so also faith apart from works is dead."
                       },
                       {
                           "reference":  "1 Peter 1:3-9",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ! According to his great mercy, he has caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead, 4 to an inheritance that is imperishable, undefiled, and unfading, kept in heaven for you, 5 who by God\u0027s power are being guarded through faith for a salvation ready to be revealed in the last time. 6 In this you rejoice, though now for a little while, if necessary, you have been grieved by various trials, 7 so that the tested genuineness of your faith—more precious than gold that perishes though it is tested by fire—may be found to result in praise and glory and honor at the revelation of Jesus Christ. 8 Though you have not seen him, you love him. Though you do not now see him, you believe in him and rejoice with joy that is inexpressible and filled with glory,9 obtaining the outcome of your faith, the salvation of your souls."
                       },
                       {
                           "reference":  "1 John 5:4-5",
                           "text":  "For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world—our faith. 5 Who is it that overcomes the world except the one who believes that Jesus is the Son of God?"
                       }
                   ]
    },
    {
        "id":  46,
        "number":  46,
        "statement":  "An Imitator of Christ",
        "declaration":  "I am an Imitator of Christ",
        "stone":  "Cubic Zirconia",
        "image":  "Imitator of Christ - Cubic Zirconia.jpeg",
        "imagePath":  "assets/gems/gem-46.jpeg",
        "verseCount":  17,
        "verses":  [
                       {
                           "reference":  "Matthew 5:43-48",
                           "text":  "“You have heard that it was said, ‘You shall love your neighbor and hate your enemy.’ 44 But I say to you, Love your enemies and pray for those who persecute you, 45 so that you may be sons of your Father who is in heaven. For he makes his sun rise on the evil and on the good and sends rain on the just and on the unjust. 46 For if you love those who love you, what reward do you have? Do not even the tax collectors do the same? 47 And if you greet only your brothers, what more are you doing than others? Do not even the Gentiles do the same? 48 You therefore must be perfect, as your heavenly Father is perfect."
                       },
                       {
                           "reference":  "Matthew 16:24-25",
                           "text":  "Then Jesus told his disciples, “If anyone would come after me, let him deny himself and take up his cross and follow me. 25 For whoever would save his life] will lose it, but whoever loses his life for my sake will find it."
                       },
                       {
                           "reference":  "Luke 6:35-36",
                           "text":  "But love your enemies, and do good, and lend, expecting nothing in return, and your reward will be great, and you will be sons of the Most High, for he is kind to the ungrateful and the evil. 36 Be merciful, even as your Father is merciful."
                       },
                       {
                           "reference":  "John 13:34-35",
                           "text":  "A new commandment I give to you, that you love one another: just as I have loved you, you also are to love one another. 35 By this all people will know that you are my disciples, if you have love for one another.”"
                       },
                       {
                           "reference":  "Romans 6:3-4",
                           "text":  "Do you not know that all of us who have been baptized into Christ Jesus were baptized into his death? 4 We were buried therefore with him by baptism into death, in order that, just as Christ was raised from the dead by the glory of the Father, we too might walk in newness of life."
                       },
                       {
                           "reference":  "Romans 6:8-11",
                           "text":  "Now if we have died with Christ, we believe that we will also live with him. 9 We know that Christ, being raised from the dead, will never die again; death no longer has dominion over him. 10 For the death he died he died to sin, once for all, but the life he lives he lives to God. 11 So you also must consider yourselves dead to sin and alive to God in Christ Jesus."
                       },
                       {
                           "reference":  "Romans 8:28-30",
                           "text":  "And we know that for those who love God all things work together for good, for those who are called according to his purpose.29 For those whom he foreknew he also predestined to be conformed to the image of his Son, in order that he might be the firstborn among many brothers. 30 And those whom he predestined he also called, and those whom he called he also justified, and those whom he justified he also glorified."
                       },
                       {
                           "reference":  "2 Corinthians 3:18",
                           "text":  "And we all, with unveiled face, beholding the glory of the Lord, are being transformed into the same image from one degree of glory to another. For this comes from the Lord who is the Spirit."
                       },
                       {
                           "reference":  "Ephesians 4:17-24",
                           "text":  "Now this I say and testify in the Lord, that you must no longer walk as the Gentiles do, in the futility of their minds. 18 They are darkened in their understanding, alienated from the life of God because of the ignorance that is in them, due to their hardness of heart. 19 They have become callous and have given themselves up to sensuality, greedy to practice every kind of impurity. 20 But that is not the way you learned Christ!— 21 assuming that you have heard about him and were taught in him, as the truth is in Jesus, 22 to put off your old self, which belongs to your former manner of life and is corrupt through deceitful desires, 23 and to be renewed in the spirit of your minds, 24 and to put on the new self, created after the likeness of God in true righteousness and holiness."
                       },
                       {
                           "reference":  "Ephesians 4:32",
                           "text":  "Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you."
                       },
                       {
                           "reference":  "Ephesians 5:1-2",
                           "text":  "Therefore be imitators of God, as beloved children. 2 And walk in love, as Christ loved us and gave himself up for us, a fragrant offering and sacrifice to God."
                       },
                       {
                           "reference":  "Ephesians 5:22-32",
                           "text":  "Wives, submit to your own husbands, as to the Lord. 23 For the husband is the head of the wife even as Christ is the head of the church, his body, and is himself its Savior. 24 Now as the church submits to Christ, so also wives should submit in everything to their husbands. 25 Husbands, love your wives, as Christ loved the church and gave himself up for her, 26 that he might sanctify her, having cleansed her by the washing of water with the word, 27 so that he might present the church to himself in splendor, without spot or wrinkle or any such thing, that she might be holy and without blemish. 28 In the same way husbands should love their wives as their own bodies. He who loves his wife loves himself. 29 For no one ever hated his own flesh, but nourishes and cherishes it, just as Christ does the church, 30 because we are members of his body. 31 “Therefore a man shall leave his father and mother and hold fast to his wife, and the two shall become one flesh.” 32 This mystery is profound, and I am saying that it refers to Christ and the church. 33 However, let each one of you love his wife as himself, and let the wife see that she respects her husband."
                       },
                       {
                           "reference":  "Philippians 2:3-8",
                           "text":  "Do nothing from selfish ambition or conceit, but in humility count others more significant than yourselves. 4 Let each of you look not only to his own interests, but also to the interests of others. 5 Have this mind among yourselves, which is yours in Christ Jesus, 6 who, though he was in the form of God, did not count equality with God a thing to be grasped, 7 but emptied himself, by taking the form of a servant, being born in the likeness of men. 8 And being found in human form, he humbled himself by becoming obedient to the point of death, even death on a cross."
                       },
                       {
                           "reference":  "Colossians 3:12-13",
                           "text":  "Put on then, as God\u0027s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience, 13 bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive."
                       },
                       {
                           "reference":  "1 Peter 1:14-16",
                           "text":  "As obedient children, do not be conformed to the passions of your former ignorance, 15 but as he who called you is holy, you also be holy in all your conduct, 16 since it is written, “You shall be holy, for I am holy.”"
                       },
                       {
                           "reference":  "1 Peter 2:18-25",
                           "text":  "Servants, be subject to your masters with all respect, not only to the good and gentle but also to the unjust. 19 For this is a gracious thing, when, mindful of God, one endures sorrows while suffering unjustly. 20 For what credit is it if, when you sin and are beaten for it, you endure? But if when you do good and suffer for it you endure, this is a gracious thing in the sight of God. 21 For to this you have been called, because Christ also suffered for you, leaving you an example, so that you might follow in his steps. 22 He committed no sin, neither was deceit found in his mouth. 23 When he was reviled, he did not revile in return; when he suffered, he did not threaten, but continued entrusting himself to him who judges justly. 24 He himself bore our sins in his body on the tree, that we might die to sin and live to righteousness. By his wounds you have been healed. 25 For you were straying like sheep, but have now returned to the Shepherd and Overseer of your souls."
                       },
                       {
                           "reference":  "1 John 2:3-6",
                           "text":  "And by this we know that we have come to know him, if we keep his commandments. 4 Whoever says “I know him” but does not keep his commandments is a liar, and the truth is not in him, 5 but whoever keeps his word, in him truly the love of God is perfected. By this we may know that we are in him: 6 whoever says he abides in him ought to walk in the same way in which he walked."
                       }
                   ]
    },
    {
        "id":  47,
        "number":  47,
        "statement":  "An Exile",
        "declaration":  "I am an Exile",
        "stone":  "Moonstone",
        "image":  "Exile - Moonstone.png",
        "imagePath":  "assets/gems/gem-47.png",
        "verseCount":  5,
        "verses":  [
                       {
                           "reference":  "Jeremiah 29:4-7",
                           "text":  "“Thus says the Lord of hosts, the God of Israel, to all the exiles whom I have sent into exile from Jerusalem to Babylon: 5 Build houses and live in them; plant gardens and eat their produce. 6 Take wives and have sons and daughters; take wives for your sons, and give your daughters in marriage, that they may bear sons and daughters; multiply there, and do not decrease. 7 But seek the welfare of the city where I have sent you into exile, and pray to the Lord on its behalf, for in its welfare you will find your welfare."
                       },
                       {
                           "reference":  "Philippians 3:20",
                           "text":  "But our citizenship is in heaven, and from it we await a Savior, the Lord Jesus Christ."
                       },
                       {
                           "reference":  "1 Peter 1:1-2",
                           "text":  "To those who are elect exiles of the Dispersion in Pontus, Galatia, Cappadocia, Asia, and Bithynia, 2 according to the foreknowledge of God the Father, in the sanctification of the Spirit, for obedience to Jesus Christ and for sprinkling with his blood: May grace and peace be multiplied to you."
                       },
                       {
                           "reference":  "1 Peter 2:9-12",
                           "text":  "But you are a chosen race, a royal priesthood, a holy nation, a people for his own possession, that you may proclaim the excellencies of him who called you out of darkness into his marvelous light. 10 Once you were not a people, but now you are God\u0027s people; once you had not received mercy, but now you have received mercy. 11 Beloved, I urge you as sojourners and exiles to abstain from the passions of the flesh, which wage war against your soul. 12 Keep your conduct among the Gentiles honorable, so that when they speak against you as evildoers, they may see your good deeds and glorify God on the day of visitation."
                       },
                       {
                           "reference":  "Hebrews 11:13-16",
                           "text":  "These all died in faith, not having received the things promised, but having seen them and greeted them from afar, and having acknowledged that they were strangers and exiles on the earth. 14 For people who speak thus make it clear that they are seeking a homeland. 15 If they had been thinking of that land from which they had gone out, they would have had opportunity to return. 16 But as it is, they desire a better country, that is, a heavenly one. Therefore God is not ashamed to be called their God, for he has prepared for them a city."
                       }
                   ]
    },
    {
        "id":  48,
        "number":  48,
        "statement":  "Tested",
        "declaration":  "I am Tested",
        "stone":  "Pure Gold",
        "image":  "Tested - Silver \u0026 Gold.png",
        "imagePath":  "assets/gems/gem-48.png",
        "verseCount":  29,
        "verses":  [
                       {
                           "reference":  "Genesis 22:1-18",
                           "text":  "After these things God tested Abraham and said to him, “Abraham!” And he said, “Here I am.” 2 He said, “Take your son, your only son Isaac, whom you love, and go to the land of Moriah, and offer him there as a burnt offering on one of the mountains of which I shall tell you.” 3 So Abraham rose early in the morning, saddled his donkey, and took two of his young men with him, and his son Isaac. And he cut the wood for the burnt offering and arose and went to the place of which God had told him. 4 On the third day Abraham lifted up his eyes and saw the place from afar. 5 Then Abraham said to his young men, “Stay here with the donkey; I and the boy will go over there and worship and come again to you.” 6 And Abraham took the wood of the burnt offering and laid it on Isaac his son. And he took in his hand the fire and the knife. So they went both of them together. 7 And Isaac said to his father Abraham, “My father!” And he said, “Here I am, my son.” He said, “Behold, the fire and the wood, but where is the lamb for a burnt offering?” 8 Abraham said, “God will provide for himself the lamb for a burnt offering, my son.” So they went both of them together. 9 When they came to the place of which God had told him, Abraham built the altar there and laid the wood in order and bound Isaac his son and laid him on the altar, on top of the wood. 10 Then Abraham reached out his hand and took the knife to slaughter his son. 11 But the angel of the Lord called to him from heaven and said, “Abraham, Abraham!” And he said, “Here I am.” 12 He said, “Do not lay your hand on the boy or do anything to him, for now I know that you fear God, seeing you have not withheld your son, your only son, from me.” 13 And Abraham lifted up his eyes and looked, and behold, behind him was a ram, caught in a thicket by his horns. And Abraham went and took the ram and offered it up as a burnt offering instead of his son. 14 So Abraham called the name of that place, “The Lord will provide”; as it is said to this day, “On the mount of the Lord it shall be provided.” 15 And the angel of the Lord called to Abraham a second time from heaven16 and said, “By myself I have sworn, declares the Lord, because you have done this and have not withheld your son, your only son, 17 I will surely bless you, and I will surely multiply your offspring as the stars of heaven and as the sand that is on the seashore. And your offspring shall possess the gate of his enemies,18 and in your offspring shall all the nations of the earth be blessed, because you have obeyed my voice.”"
                       },
                       {
                           "reference":  "Exodus 20:20",
                           "text":  "Moses said to the people, “Do not fear, for God has come to test you, that the fear of him may be before you, that you may not sin.”"
                       },
                       {
                           "reference":  "Deuteronomy 8:2-5, 11-20",
                           "text":  "And you shall remember the whole way that the Lord your God has led you these forty years in the wilderness, that he might humble you, testing you to know what was in your heart, whether you would keep his commandments or not. 3 And he humbled you and let you hunger and fed you with manna, which you did not know, nor did your fathers know, that he might make you know that man does not live by bread alone, but man lives by every word that comes from the mouth of the Lord. 4 Your clothing did not wear out on you and your foot did not swell these forty years. 5 Know then in your heart that, as a man disciplines his son, the Lord your God disciplines you…\n“Take care lest you forget the Lord your God by not keeping his commandments and his rules and his statutes, which I command you today,12 lest, when you have eaten and are full and have built good houses and live in them, 13 and when your herds and flocks multiply and your silver and gold is multiplied and all that you have is multiplied, 14 then your heart be lifted up, and you forget the Lord your God, who brought you out of the land of Egypt, out of the house of slavery, 15 who led you through the great and terrifying wilderness, with its fiery serpents and scorpions and thirsty ground where there was no water, who brought you water out of the flinty rock, 16 who fed you in the wilderness with manna that your fathers did not know, that he might humble you and test you, to do you good in the end. 17 Beware lest you say in your heart, ‘My power and the might of my hand have gotten me this wealth.’ 18 You shall remember the Lord your God, for it is he who gives you power to get wealth, that he may confirm his covenant that he swore to your fathers, as it is this day. 19 And if you forget the Lord your God and go after other gods and serve them and worship them, I solemnly warn you today that you shall surely perish. 20 Like the nations that the Lord makes to perish before you, so shall you perish, because you would not obey the voice of the Lord your God."
                       },
                       {
                           "reference":  "Job",
                           "text":  "All of it — read the Book of Job."
                       },
                       {
                           "reference":  "Psalm 11:4-5",
                           "text":  "The Lord is in his holy temple; the Lord\u0027s throne is in heaven; his eyes see, his eyelids test the children of man.5 The Lord tests the righteous, but his soul hates the wicked and the one who loves violence."
                       },
                       {
                           "reference":  "Psalm 17:3",
                           "text":  "You have tried my heart, you have visited me by night, you have tested me, and you will find nothing; I have purposed that my mouth will not transgress."
                       },
                       {
                           "reference":  "Psalm 26:2",
                           "text":  "Prove me, O Lord, and try me; test my heart and my mind."
                       },
                       {
                           "reference":  "Psalm 66:10-12",
                           "text":  "For you, O God, have tested us; you have tried us as silver is tried. You brought us into the net; you laid a crushing burden on our backs; you let men ride over our heads; we went through fire and through water; yet you have brought us out to a place of abundance."
                       },
                       {
                           "reference":  "Psalm 139:23-24",
                           "text":  "Search me, O God, and know my heart! Try me and know my thoughts! And see if there be any grievous way in me, and lead me in the way everlasting."
                       },
                       {
                           "reference":  "Proverbs 17:3",
                           "text":  "The crucible is for silver, and the furnace is for gold, and the Lord tests hearts."
                       },
                       {
                           "reference":  "Isaiah 48:9-11",
                           "text":  "“For my name\u0027s sake I defer my anger; for the sake of my praise I restrain it for you, that I may not cut you off. 10 Behold, I have refined you, but not as silver; I have tried you in the furnace of affliction. 11 For my own sake, for my own sake, I do it, for how should my name be profaned? My glory I will not give to another."
                       },
                       {
                           "reference":  "Jeremiah 17:10",
                           "text":  "The heart is deceitful above all things, and desperately sick; who can understand it?\n10 “I the Lord search the heart and test the mind, to give every man according to his ways, according to the fruit of his deeds.”"
                       },
                       {
                           "reference":  "Malachi 3:3",
                           "text":  "He will sit as a refiner and purifier of silver, and he will purify the sons of Levi and refine them like gold and silver, and they will bring offerings in righteousness to the Lord."
                       },
                       {
                           "reference":  "Luke 4:1-13",
                           "text":  "And Jesus, full of the Holy Spirit, returned from the Jordan and was led by the Spirit in the wilderness 2 for forty days, being tempted by the devil. And he ate nothing during those days. And when they were ended, he was hungry.3 The devil said to him, “If you are the Son of God, command this stone to become bread.” 4 And Jesus answered him, “It is written, ‘Man shall not live by bread alone.’” 5 And the devil took him up and showed him all the kingdoms of the world in a moment of time, 6 and said to him, “To you I will give all this authority and their glory, for it has been delivered to me, and I give it to whom I will. 7 If you, then, will worship me, it will all be yours.” 8 And Jesus answered him, “It is written,\n“‘You shall worship the Lord your God, and him only shall you serve.’”\n9 And he took him to Jerusalem and set him on the pinnacle of the temple and said to him, “If you are the Son of God, throw yourself down from here, 10 for it is written,\n“‘He will command his angels concerning you, to guard you,’\n11 and “‘On their hands they will bear you up, lest you strike your foot against a stone.’”\n12 And Jesus answered him, “It is said, ‘You shall not put the Lord your God to the test.’” 13 And when the devil had ended every temptation, he departed from him until an opportune time."
                       },
                       {
                           "reference":  "Acts 14:21-22",
                           "text":  "When they had preached the gospel to that city and had made many disciples, they returned to t Lystra and to Iconium and to Antioch, strengthening the souls of the disciples, encouraging them to continue in the faith, and saying that through many tribulations we must enter the kingdom of God."
                       },
                       {
                           "reference":  "Romans 5:3-5",
                           "text":  "Not only that, but we rejoice in our sufferings, knowing that suffering produces endurance, and endurance produces character, and character produces hope, and hope does not put us to shame, because God\u0027s love has been poured into our hearts through the Holy Spirit who has been given to us."
                       },
                       {
                           "reference":  "1 Corinthians 10:13",
                           "text":  "No temptation has overtaken you that is not common to man. God is faithful, and he will not let you be tempted beyond your ability, but with the temptation he will also provide the way of escape, that you may be able to endure it."
                       },
                       {
                           "reference":  "2 Corinthians 13:5",
                           "text":  "Examine yourselves, to see whether you are in the faith. Test yourselves. Or do you not realize this about yourselves, that Jesus Christ is in you? —unless indeed you fail to meet the test!"
                       },
                       {
                           "reference":  "1 Thessalonians 2:4",
                           "text":  "But just as we have been approved by God to be entrusted with the gospel, so we speak, not to please man, but to please God who tests our hearts."
                       },
                       {
                           "reference":  "1 Thessalonians 5:21",
                           "text":  "But test everything; hold fast what is good."
                       },
                       {
                           "reference":  "Hebrews 11:17-19",
                           "text":  "By faith Abraham, when he was tested, offered up Isaac, and he who had received the promises was in the act of offering up his only son, of whom it was said, “Through Isaac shall your offspring be named.” He considered that God was able even to raise him from the dead, from which, figuratively speaking, he did receive him back."
                       },
                       {
                           "reference":  "Hebrews 12:4-11",
                           "text":  "In your struggle against sin you have not yet resisted to the point of shedding your blood. And have you forgotten the exhortation that addresses you as sons? “My son, do not regard lightly the discipline of the Lord, nor be weary when reproved by him. For the Lord disciplines the one he loves, and chastises every son whom he receives.” It is for discipline that you have to endure. God is treating you as sons. For what son is there whom his father does not discipline? If you are left without discipline, in which all have participated, then you are illegitimate children and not sons. Besides this, we have had earthly fathers who disciplined us and we respected them. Shall we not much more be subject to the Father of spirits and live? 10 For they disciplined us for a short time as it seemed best to them, but he disciplines us for our good, that we may share his holiness. 11 For the moment all discipline seems painful rather than pleasant, but later it yields the peaceful fruit of righteousness to those who have been trained by it."
                       },
                       {
                           "reference":  "James 1:2-4",
                           "text":  "Count it all joy, my brothers, when you meet trials of various kinds, for you know that the testing of your faith produces steadfastness. And let steadfastness have its full effect, that you may be perfect and complete, lacking in nothing."
                       },
                       {
                           "reference":  "James 1:12",
                           "text":  "Blessed is the man who remains steadfast under trial, for when he has stood the test he will receive the crown of life, which God has promised to those who love him."
                       },
                       {
                           "reference":  "1 Peter 1:6-9",
                           "text":  "In this you rejoice, though now for a little while, if necessary, you have been grieved by various trials, so that the tested genuineness of your faith—more precious than gold that perishes though it is tested by fire—may be found to result in praise and glory and honor at the revelation of Jesus Christ. Though you have not seen him, you love him. Though you do not now see him, you believe in him and rejoice with joy that is inexpressible and filled with glory, obtaining the outcome of your faith, the salvation of your souls."
                       },
                       {
                           "reference":  "1 Peter 4:12-19",
                           "text":  "Beloved, do not be surprised at the fiery trial when it comes upon you to test you, as though something strange were happening to you. But rejoice insofar as you share Christ\u0027s sufferings, that you may also rejoice and be glad when his glory is revealed. If you are insulted for the name of Christ, you are blessed, because the Spirit of glory and of God rests upon you. But let none of you suffer as a murderer or a thief or an evildoer or as a meddler. Yet if anyone suffers as a Christian, let him not be ashamed, but let him glorify God in that name."
                       },
                       {
                           "reference":  "1 Peter 5:10",
                           "text":  "And after you have suffered a little while, the God of all grace, who has called you to his eternal glory in Christ, will himself restore, confirm, strengthen, and establish you."
                       },
                       {
                           "reference":  "2 Peter 2:9",
                           "text":  "Then the Lord knows how to rescue the godly from trials, and to keep the unrighteous under punishment until the day of judgment,"
                       },
                       {
                           "reference":  "Revelation 2:10",
                           "text":  "Do not fear what you are about to suffer. Behold, the devil is about to throw some of you into prison, that you may be tested, and for ten days you will have tribulation. Be faithful unto death, and I will give you the crown of life."
                       }
                   ]
    },
    {
        "id":  49,
        "number":  49,
        "statement":  "Resilient",
        "declaration":  "I am Resilient",
        "stone":  "Ruby",
        "image":  "Resilient - Ruby.png",
        "imagePath":  "assets/gems/gem-49.png",
        "verseCount":  14,
        "verses":  [
                       {
                           "reference":  "Psalm 37:23-24",
                           "text":  "The steps of a man are established by the Lord, when he delights in his way; 24 though he fall, he shall not be cast headlong, for the Lord upholds his hand."
                       },
                       {
                           "reference":  "Isaiah 43:1-3",
                           "text":  "But now thus says the Lord, he who created you, O Jacob, he who formed you, O Israel: “Fear not, for I have redeemed you; I have called you by name, you are mine. 2 When you pass through the waters, I will be with you; and through the rivers, they shall not overwhelm you; when you walk through fire you shall not be burned, and the flame shall not consume you.3 For I am the Lord your God, the Holy One of Israel, your Savior."
                       },
                       {
                           "reference":  "Habakkuk 3:17-18",
                           "text":  "Though the fig tree should not blossom, nor fruit be on the vines, the produce of the olive fail and the fields yield no food, the flock be cut off from the fold and there be no herd in the stalls, yet I will rejoice in the Lord; I will take joy in the God of my salvation."
                       },
                       {
                           "reference":  "John 16:33",
                           "text":  "In the world you will have tribulation. But take heart, I have overcome the world."
                       },
                       {
                           "reference":  "Romans 8:18-21",
                           "text":  "For I consider that the sufferings of this present time are not worth comparing with the glory that is to be revealed to us. 19 For the creation waits with eager longing for the revealing of the sons of God. 20 For the creation was subjected to futility, not willingly, but because of him who subjected it, in hope 21 that the creation itself will be set free from its bondage to corruption and obtain the freedom of the glory of the children of God."
                       },
                       {
                           "reference":  "2 Corinthians 4:7-11",
                           "text":  "But we have this treasure in jars of clay, to show that the surpassing power belongs to God and not to us. 8 We are afflicted in every way, but not crushed; perplexed, but not driven to despair; 9 persecuted, but not forsaken; struck down, but not destroyed; 10 always carrying in the body the death of Jesus, so that the life of Jesus also may be manifested in our bodies. 11 For we who live are always being given over to death for Jesus\u0027 sake, so that the life of Jesus also may be manifested in our mortal flesh."
                       },
                       {
                           "reference":  "2 Corinthians 4:16-18",
                           "text":  "So we do not lose heart. Though our outer self is wasting away, our inner self is being renewed day by day.17 For this light momentary affliction is preparing for us an eternal weight of glory beyond all comparison, 18 as we look not to the things that are seen but to the things that are unseen. For the things that are seen are transient, but the things that are unseen are eternal."
                       },
                       {
                           "reference":  "2 Corinthians 12:9-10",
                           "text":  "“My grace is sufficient for you, for my power is made perfect in weakness.” Therefore I will boast all the more gladly of my weaknesses, so that the power of Christ may rest upon me. 10 For the sake of Christ, then, I am content with weaknesses, insults, hardships, persecutions, and calamities. For when I am weak, then I am strong."
                       },
                       {
                           "reference":  "Galatians 6:9",
                           "text":  "And let us not grow weary of doing good, for in due season we will reap, if we do not give up. 10 So then, as we have opportunity, let us do good to everyone, and especially to those who are of the household of faith."
                       },
                       {
                           "reference":  "Philippians 4:11-13",
                           "text":  "Not that I am speaking of being in need, for I have learned, in whatever situation I am, to be content. 12 I know how to be brought low, and I know how to abound. In any and every circumstance, I have learned the secret of facing plenty and hunger, abundance and need. 13 I can do all things through him who strengthens me."
                       },
                       {
                           "reference":  "Hebrews 10:23-25",
                           "text":  "Let us hold fast the confession of our hope without wavering, for he who promised is faithful. 24 And let us consider how to stir up one another to love and good works, 25 not neglecting to meet together, as is the habit of some, but encouraging one another, and all the more as you see the Day drawing near."
                       },
                       {
                           "reference":  "James 1:2-4,12",
                           "text":  "Count it all joy, my brothers, when you meet trials of various kinds, 3 for you know that the testing of your faith produces steadfastness. 4 And let steadfastness have its full effect, that you may be perfect and complete, lacking in nothing…\nBlessed is the man who remains steadfast under trial, for when he has stood the test he will receive the crown of life, which God has promised to those who love him."
                       },
                       {
                           "reference":  "1 Peter 4:12-14",
                           "text":  "Beloved, do not be surprised at the fiery trial when it comes upon you to test you, as though something strange were happening to you. 13 But rejoice insofar as you share Christ\u0027s sufferings, that you may also rejoice and be glad when his glory is revealed. 14 If you are insulted for the name of Christ, you are blessed, because the Spirit of glory and of God rests upon you."
                       },
                       {
                           "reference":  "1 Peter 5:6-9",
                           "text":  "Humble yourselves, therefore, under the mighty hand of God so that at the proper time he may exalt you, 7 casting all your anxieties on him, because he cares for you. 8 Be sober-minded; be watchful. Your adversary the devil prowls around like a roaring lion, seeking someone to devour.9 Resist him, firm in your faith, knowing that the same kinds of suffering are being experienced by your brotherhood throughout the world."
                       }
                   ]
    },
    {
        "id":  50,
        "number":  50,
        "statement":  "Strong, Bold",
        "declaration":  "I am Strong / Bold",
        "stone":  "Spinel",
        "image":  "Strong - Spinel .png",
        "imagePath":  "assets/gems/gem-50.png",
        "verseCount":  17,
        "verses":  [
                       {
                           "reference":  "Exodus 15:2",
                           "text":  "“I will sing to the Lord, for he has triumphed gloriously; the horse and his rider he has thrown into the sea. 2 The Lord is my strength and my song, and he has become my salvation; this is my God, and I will praise him, my father\u0027s God, and I will exalt him. 3 The Lord is a man of war; the Lord is his name."
                       },
                       {
                           "reference":  "Deuteronomy 20:1-4",
                           "text":  "“When you go out to war against your enemies and see horses and chariots and an army larger than your own, you shall not be afraid of them, for the Lord your God is with you, who brought you up out of the land of Egypt. 2 And when you draw near to the battle, the priest shall come forward and speak to the people 3 and shall say to them, ‘Hear, O Israel, today you are drawing near for battle against your enemies: let not your heart faint. Do not fear or panic or be in dread of them, 4 for the Lord your God is he who goes with you to fight for you against your enemies, to give you the victory.’"
                       },
                       {
                           "reference":  "Deuteronomy 31:6",
                           "text":  "Be strong and courageous. Do not fear or be in dread of them, for it is the Lord your God who goes with you. He will not leave you or forsake you.”"
                       },
                       {
                           "reference":  "Joshua 1:9",
                           "text":  "Have I not commanded you? Be strong and courageous. Do not be frightened, and do not be dismayed, for the Lord your God is with you wherever you go."
                       },
                       {
                           "reference":  "Psalm 18",
                           "text":  "I love you, O Lord, my strength.\n2 The Lord is my rock and my fortress and my deliverer, my God, my rock, in whom I take refuge, my shield, and the horn of my salvation, my stronghold.\n3 I call upon the Lord, who is worthy to be praised, and I am saved from my enemies.\n4 The cords of death encompassed me; the torrents of destruction assailed me;\n5 the cords of Sheol entangled me; the snares of death confronted me.\n6 In my distress I called upon the Lord; to my God I cried for help.\nFrom his temple he heard my voice, and my cry to him reached his ears.\n7 Then the earth reeled and rocked; the foundations also of the mountains trembled and quaked, because he was angry.\n8 Smoke went up from his nostrils, and devouring fire from his mouth; glowing coals flamed forth from him.\n9 He bowed the heavens and came down; thick darkness was under his feet.\n10 He rode on a cherub and flew; he came swiftly on the wings of the wind.\n11 He made darkness his covering, his canopy around him, thick clouds dark with water.\n12 Out of the brightness before him hailstones and coals of fire broke through his clouds.\n13 The Lord also thundered in the heavens, and the Most High uttered his voice, hailstones and coals of fire.\n14 And he sent out his arrows and scattered them; he flashed forth lightnings and routed them.\n15 Then the channels of the sea were seen, and the foundations of the world were laid bare, at your rebuke, O Lord, at the blast of the breath of your nostrils.\n16 He sent from on high, he took me; he drew me out of many waters.\n17 He rescued me from my strong enemy and from those who hated me, for they were too mighty for me.\n18 They confronted me in the day of my calamity, but the Lord was my support.\n19 He brought me out into a broad place; he rescued me, because he delighted in me.\n20 The Lord dealt with me according to my righteousness; according to the cleanness of my hands he rewarded me.\n21 For I have kept the ways of the Lord, and have not wickedly departed from my God.\n22 For all his rules were before me, and his statutes I did not put away from me.\n23 I was blameless before him, and I kept myself from my guilt.\n24 So the Lord has rewarded me according to my righteousness, according to the cleanness of my hands in his sight.\n25 With the merciful you show yourself merciful; with the blameless man you show yourself blameless;\n26 with the purified you show yourself pure; and with the crooked you make yourself seem tortuous.\n27 For you save a humble people, but the haughty eyes you bring down.\n28 For it is you who light my lamp; the Lord my God lightens my darkness.\n29 For by you I can run against a troop, and by my God I can leap over a wall.\n30 This God—his way is perfect; the word of the Lord proves true; he is a shield for all those who take refuge in him.\n31 For who is God, but the Lord? And who is a rock, except our God?—\n32 the God who equipped me with strength and made my way blameless.\n33 He made my feet like the feet of a deer and set me secure on the heights.\n34 He trains my hands for war, so that my arms can bend a bow of bronze.\n35 You have given me the shield of your salvation, and your right hand supported me, and your gentleness made me great.\n36 You gave a wide place for my steps under me, and my feet did not slip.\n37 I pursued my enemies and overtook them, and did not turn back till they were consumed.\n38 I thrust them through, so that they were not able to rise; they fell under my feet.\n39 For you equipped me with strength for the battle; you made those who rise against me sink under me.\n40 You made my enemies turn their backs to me, and those who hated me I destroyed.\n41 They cried for help, but there was none to save; they cried to the Lord, but he did not answer them.\n42 I beat them fine as dust before the wind; I cast them out like the mire of the streets.\n43 You delivered me from strife with the people; you made me the head of the nations; people whom I had not known served me.\n44 As soon as they heard of me they obeyed me; foreigners came cringing to me.\n45 Foreigners lost heart and came trembling out of their fortresses.\n46 The Lord lives, and blessed be my rock, and exalted be the God of my salvation—\n47 the God who gave me vengeance and subdued peoples under me, 48 who rescued me from my enemies; yes, you exalted me above those who rose against me; you delivered me from the man of violence.\n49 For this I will praise you, O Lord, among the nations, and sing to your name.\n50 Great salvation he brings to his king, and shows steadfast love to his anointed, to David and his offspring forever."
                       },
                       {
                           "reference":  "Psalm 28:7-8",
                           "text":  "The Lord is my strength and my shield; in him my heart trusts, and I am helped;\nmy heart exults, and with my song I give thanks to him. 8 The Lord is the strength of his people; he is the saving refuge of his anointed."
                       },
                       {
                           "reference":  "Psalm 46:1-3",
                           "text":  "God is our refuge and strength, a very present help in trouble. 2 Therefore we will not fear though the earth give way, though the mountains be moved into the heart of the sea, 3 though its waters roar and foam, though the mountains tremble at its swelling."
                       },
                       {
                           "reference":  "Psalm 62:5-7",
                           "text":  "For God alone, O my soul, wait in silence, for my hope is from him.\n6 He only is my rock and my salvation, my fortress; I shall not be shaken.\n7 On God rests my salvation and my glory; my mighty rock, my refuge is God."
                       },
                       {
                           "reference":  "Psalm 73:26",
                           "text":  "My flesh and my heart may fail, but God is the strength of my heart and my portion forever."
                       },
                       {
                           "reference":  "Psalm 84:5-7",
                           "text":  "Blessed are those whose strength is in you, in whose heart are the highways to Zion.\n6 As they go through the Valley of Baca they make it a place of springs; the early rain also covers it with pools. 7 They go from strength to strength; each one appears before God in Zion."
                       },
                       {
                           "reference":  "Proverbs 28:1",
                           "text":  "The wicked flee when no one pursues, but the righteous are bold as a lion."
                       },
                       {
                           "reference":  "Isaiah 40:28-31",
                           "text":  "Have you not known? Have you not heard?\nThe Lord is the everlasting God, the Creator of the ends of the earth.\nHe does not faint or grow weary; his understanding is unsearchable.\n29 He gives power to the faint, and to him who has no might he increases strength.\n30 Even youths shall faint and be weary, and young men shall fall exhausted;\n31 but they who wait for the Lord shall renew their strength; they shall mount up with wings like eagles; they shall run and not be weary; they shall walk and not faint."
                       },
                       {
                           "reference":  "Isaiah 41:10",
                           "text":  "Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you, I will uphold you with my righteous right hand."
                       },
                       {
                           "reference":  "Romans 8:32",
                           "text":  ""
                       },
                       {
                           "reference":  "2 Corinthians 12:9-10",
                           "text":  "But he said to me, “My grace is sufficient for you, for my power is made perfect in weakness.” Therefore I will boast all the more gladly of my weaknesses, so that the power of Christ may rest upon me. 10 For the sake of Christ, then, I am content with weaknesses, insults, hardships, persecutions, and calamities. For when I am weak, then I am strong."
                       },
                       {
                           "reference":  "Philippians 4:11-13",
                           "text":  "Not that I am speaking of being in need, for I have learned, in whatever situation I am, to be content. 12 I know how to be brought low, and I know how to abound. In any and every circumstance, I have learned the secret of facing plenty and hunger, abundance and need. 13 I can do all things through him who strengthens me."
                       },
                       {
                           "reference":  "2 Timothy 1:7",
                           "text":  "For God gave us a spirit not of fear but of power and love and self-control."
                       }
                   ]
    },
    {
        "id":  51,
        "number":  51,
        "statement":  "Fearless",
        "declaration":  "I am Fearless",
        "stone":  "Mandarin Garnet",
        "image":  "Fearless - Mandarin Garnet.jpg",
        "imagePath":  "assets/gems/gem-51.jpg",
        "verseCount":  19,
        "verses":  [
                       {
                           "reference":  "Exodus 14:13-14",
                           "text":  "And Moses said to the people, “Fear not, stand firm, and see the salvation of the Lord, which he will work for you today. For the Egyptians whom you see today, you shall never see again. The Lord will fight for you, and you have only to be silent.”"
                       },
                       {
                           "reference":  "Deuteronomy 3:22 — Taking the land…",
                           "text":  "‘You shall not fear them, for it is the Lord your God who fights for you.’"
                       },
                       {
                           "reference":  "Deuteronomy 31:6 — Taking the land…",
                           "text":  "Be strong and courageous. Do not fear or be in dread of them, for it is the Lord your God who goes with you. He will not leave you or forsake you.”"
                       },
                       {
                           "reference":  "Lamentations 3:55-57",
                           "text":  "“I called on your name, O Lord, from the depths of the pit;\n56 you heard my plea, ‘Do not close your ear to my cry for help!’\n57 You came near when I called on you; you said, ‘Do not fear!’"
                       },
                       {
                           "reference":  "Psalm 27:1-5, 13-14",
                           "text":  "The Lord is my light and my salvation; whom shall I fear?\nThe Lord is the stronghold of my life; of whom shall I be afraid?\n2 When evildoers assail me to eat up my flesh, my adversaries and foes, it is they who stumble and fall.\n3 Though an army encamp against me, my heart shall not fear; though war arise against me, yet I will be confident.\n4 One thing have I asked of the Lord, that will I seek after, that I may dwell in the house of the Lord all the days of my life, to gaze upon the beauty of the Lord and to inquire in his temple.\n5 For he will hide me in his shelter in the day of trouble; he will conceal me under the cover of his tent; he will lift me high upon a rock.\n13 I believe that I shall look upon the goodness of the Lord in the land of the living!\n14 Wait for the Lord; be strong, and let your heart take courage; wait for the Lord!"
                       },
                       {
                           "reference":  "Psalm 34:4-7",
                           "text":  "I sought the Lord, and he answered me and delivered me from all my fears.\n5 Those who look to him are radiant, and their faces shall never be ashamed.\n6 This poor man cried, and the Lord heard him and saved him out of all his troubles.\n7 The angel of the Lord encamps around those who fear him, and delivers them."
                       },
                       {
                           "reference":  "Psalm 46",
                           "text":  "God is our refuge and strength, a very present help in trouble.\n2 Therefore we will not fear though the earth give way, though the mountains be moved into the heart of the sea, 3 though its waters roar and foam, though the mountains tremble at its swelling.\n4 There is a river whose streams make glad the city of God, the holy habitation of the Most High.\n5 God is in the midst of her; she shall not be moved; God will help her when morning dawns.\n6 The nations rage, the kingdoms totter; he utters his voice, the earth melts.\n7 The Lord of hosts is with us; the God of Jacob is our fortress.\n8 Come, behold the works of the Lord, how he has brought desolations on the earth.\n9 He makes wars cease to the end of the earth; he breaks the bow and shatters the spear; he burns the chariots with fire.\n10 “Be still, and know that I am God. I will be exalted among the nations, I will be exalted in the earth!”\n11 The Lord of hosts is with us; the God of Jacob is our fortress."
                       },
                       {
                           "reference":  "Psalm 112:6-8",
                           "text":  "For the righteous will never be moved; he will be remembered forever.\n7 He is not afraid of bad news; his heart is firm, trusting in the Lord.\n8 His heart is steady; he will not be afraid, until he looks in triumph on his adversaries."
                       },
                       {
                           "reference":  "Psalm 118:5-6",
                           "text":  "Out of my distress I called on the Lord; the Lord answered me and set me free.\n6 The Lord is on my side; I will not fear. What can man do to me?"
                       },
                       {
                           "reference":  "Isaiah 26:3",
                           "text":  "You keep him in perfect peace whose mind is stayed on you, because he trusts in you."
                       },
                       {
                           "reference":  "Isaiah 41:10",
                           "text":  "Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you, I will uphold you with my righteous right hand."
                       },
                       {
                           "reference":  "Isaiah 43:1-5",
                           "text":  "But now thus says the Lord, he who created you, O Jacob, he who formed you, O Israel: “Fear not, for I have redeemed you; I have called you by name, you are mine. When you pass through the waters, I will be with you; and through the rivers, they shall not overwhelm you; when you walk through fire you shall not be burned, and the flame shall not consume you. For I am the Lord your God, the Holy One of Israel, your Savior. I give Egypt as your ransom, Cush and Seba in exchange for you. Because you are precious in my eyes, and honored, and I love you, I give men in return for you, peoples in exchange for your life. Fear not, for I am with you; I will bring your offspring from the east, and from the west I will gather you."
                       },
                       {
                           "reference":  "Matthew 10:28-30",
                           "text":  "And do not fear those who kill the body but cannot kill the soul. Rather fear him who can destroy both soul and body in hell. 29 Are not two sparrows sold for a penny? And not one of them will fall to the ground apart from your Father. 30 But even the hairs of your head are all numbered."
                       },
                       {
                           "reference":  "Romans 8:15",
                           "text":  "For you did not receive the spirit of slavery to fall back into fear, but you have received the Spirit of adoption as sons, by whom we cry, “Abba! Father!”"
                       },
                       {
                           "reference":  "Philippians 4:6-7",
                           "text":  "Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus."
                       },
                       {
                           "reference":  "2 Timothy 1:7",
                           "text":  "For God gave us a spirit not of fear but of power and love and self-control."
                       },
                       {
                           "reference":  "Hebrews 13:6",
                           "text":  "So we can confidently say, “The Lord is my helper; I will not fear; what can man do to me?”"
                       },
                       {
                           "reference":  "1 Peter 5:6-7",
                           "text":  "Humble yourselves, therefore, under the mighty hand of God so that at the proper time he may exalt you, casting all your anxieties on him, because he cares for you."
                       },
                       {
                           "reference":  "1 John 4:18",
                           "text":  "There is no fear in love, but perfect love casts out fear. For fear has to do with punishment, and whoever fears has not been perfected in love."
                       }
                   ]
    },
    {
        "id":  52,
        "number":  52,
        "statement":  "Salt and Light",
        "declaration":  "I am Salt and Light",
        "stone":  "Yellow Diamond",
        "image":  "Salt and Light - Yellow Diamond .png",
        "imagePath":  "assets/gems/gem-52.png",
        "verseCount":  6,
        "verses":  [
                       {
                           "reference":  "Isaiah 60:1-3",
                           "text":  "Arise, shine, for your light has come, and the glory of the Lord has risen upon you.\n2 For behold, darkness shall cover the earth, and thick darkness the peoples;\nbut the Lord will arise upon you, and his glory will be seen upon you.\n3 And nations shall come to your light, and kings to the brightness of your rising."
                       },
                       {
                           "reference":  "Matthew 5:13-16",
                           "text":  "“You are the salt of the earth, but if salt has lost its taste, how shall its saltiness be restored? It is no longer good for anything except to be thrown out and trampled under people\u0027s feet. 14 “You are the light of the world. A city set on a hill cannot be hidden. 15 Nor do people light a lamp and put it under a basket, but on a stand, and it gives light to all in the house. 16 In the same way, let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven."
                       },
                       {
                           "reference":  "Acts 13:47",
                           "text":  "For so the Lord has commanded us, saying,\n“‘I have made you a light for the Gentiles,\nthat you may bring salvation to the ends of the earth.’”"
                       },
                       {
                           "reference":  "Philippians 2:14-16",
                           "text":  "Do all things without grumbling or disputing, 15 that you may be blameless and innocent, children of God without blemish in the midst of a crooked and twisted generation, among whom you shine as lights in the world, 16 holding fast to the word of life, so that in the day of Christ I may be proud that I did not run in vain or labor in vain."
                       },
                       {
                           "reference":  "Colossians 4:5-6",
                           "text":  "Walk in wisdom toward outsiders, making the best use of the time. 6 Let your speech always be gracious, seasoned with salt, so that you may know how you ought to answer each person."
                       },
                       {
                           "reference":  "1 John 1:5-7",
                           "text":  "This is the message we have heard from him and proclaim to you, that God is light, and in him is no darkness at all. 6 If we say we have fellowship with him while we walk in darkness, we lie and do not practice the truth. 7 But if we walk in the light, as he is in the light, we have fellowship with one another, and the blood of Jesus his Son cleanses us from all sin."
                       }
                   ]
    },
    {
        "id":  53,
        "number":  53,
        "statement":  "Victorious",
        "declaration":  "I am Victorious",
        "stone":  "Mystic Topaz",
        "image":  "Victorious - Mystic Topaz.png",
        "imagePath":  "assets/gems/gem-53.png",
        "verseCount":  23,
        "verses":  [
                       {
                           "reference":  "Exodus 14:10-14",
                           "text":  "When Pharaoh drew near, the people of Israel lifted up their eyes, and behold, the Egyptians were marching after them, and they feared greatly. And the people of Israel cried out to the Lord. 11 They said to Moses, “Is it because there are no graves in Egypt that you have taken us away to die in the wilderness? What have you done to us in bringing us out of Egypt? 12 Is not this what we said to you in Egypt: ‘Leave us alone that we may serve the Egyptians’? For it would have been better for us to serve the Egyptians than to die in the wilderness.” 13 And Moses said to the people, “Fear not, stand firm, and see the salvation of the Lord, which he will work for you today. For the Egyptians whom you see today, you shall never see again. 14 The Lord will fight for you, and you have only to be silent.”"
                       },
                       {
                           "reference":  "Exodus 15:1-18",
                           "text":  "Then Moses and the people of Israel sang this song to the Lord, saying,\n“I will sing to the Lord, for he has triumphed gloriously; the horse and his rider he has thrown into the sea.\n2 The Lord is my strength and my song, and he has become my salvation; this is my God, and I will praise him, my father\u0027s God, and I will exalt him.\n3 The Lord is a man of war; the Lord is his name.\n4 “Pharaoh\u0027s chariots and his host he cast into the sea, and his chosen officers were sunk in the Red Sea.\n5 The floods covered them; they went down into the depths like a stone.\n6 Your right hand, O Lord, glorious in power, your right hand, O Lord, shatters the enemy.\n7 In the greatness of your majesty you overthrow your adversaries; you send out your fury; it consumes them like stubble.\n8 At the blast of your nostrils the waters piled up; the floods stood up in a heap; the deeps congealed in the heart of the sea.\n9 The enemy said, ‘I will pursue, I will overtake, I will divide the spoil, my desire shall have its fill of them.\nI will draw my sword; my hand shall destroy them.’\n10 You blew with your wind; the sea covered them; they sank like lead in the mighty waters.\n11 “Who is like you, O Lord, among the gods? Who is like you, majestic in holiness, awesome in glorious deeds, doing wonders?\n12 You stretched out your right hand; the earth swallowed them.\n13 “You have led in your steadfast love the people whom you have redeemed; you have guided them by your strength to your holy abode.\n14 The peoples have heard; they tremble; pangs have seized the inhabitants of Philistia.\n15 Now are the chiefs of Edom dismayed; trembling seizes the leaders of Moab; all the inhabitants of Canaan have melted away.\n16 Terror and dread fall upon them; because of the greatness of your arm, they are still as a stone,\ntill your people, O Lord, pass by, till the people pass by whom you have purchased.\n17 You will bring them in and plant them on your own mountain, the place, O Lord, which you have made for your abode, the sanctuary, O Lord, which your hands have established.\n18 The Lord will reign forever and ever.”"
                       },
                       {
                           "reference":  "Deuteronomy 20:4",
                           "text":  "“When you go out to war against your enemies and see horses and chariots and an army larger than your own, you shall not be afraid of them, for the Lord your God is with you, who brought you up out of the land of Egypt. 2 And when you draw near to the battle, the priest shall come forward and speak to the people 3 and shall say to them, ‘Hear, O Israel, today you are drawing near for battle against your enemies: let not your heart faint. Do not fear or panic or be in dread of them, 4 for the Lord your God is he who goes with you to fight for you against your enemies, to give you the victory.’"
                       },
                       {
                           "reference":  "Proverbs 21:31",
                           "text":  "The horse is made ready for the day of battle, but the victory belongs to the Lord."
                       },
                       {
                           "reference":  "Mark 16:15-18",
                           "text":  "And he said to them, “Go into all the world and proclaim the gospel to the whole creation. 16 Whoever believes and is baptized will be saved, but whoever does not believe will be condemned. 17 And these signs will accompany those who believe: in my name they will cast out demons; they will speak in new tongues; 18 they will pick up serpents with their hands; and if they drink any deadly poison, it will not hurt them; they will lay their hands on the sick, and they will recover.”"
                       },
                       {
                           "reference":  "Luke 1:35-38",
                           "text":  "And the angel answered her, “The Holy Spirit will come upon you, and the power of the Most High will overshadow you; therefore the child to be born will be called holy—the Son of God. 36 And behold, your relative Elizabeth in her old age has also conceived a son, and this is the sixth month with her who was called barren. 37 For nothing will be impossible with God.” 38 And Mary said, “Behold, I am the servant of the Lord; let it be to me according to your word.” And the angel departed from her."
                       },
                       {
                           "reference":  "Luke 10:17-20",
                           "text":  "The seventy-two returned with joy, saying, “Lord, even the demons are subject to us in your name!”18 And he said to them, “I saw Satan fall like lightning from heaven. 19 Behold, I have given you authority to tread on serpents and scorpions, and over all the power of the enemy, and nothing shall hurt you.20 Nevertheless, do not rejoice in this, that the spirits are subject to you, but rejoice that your names are written in heaven.”"
                       },
                       {
                           "reference":  "John 16:32-33",
                           "text":  "Behold, the hour is coming, indeed it has come, when you will be scattered, each to his own home, and will leave me alone. Yet I am not alone, for the Father is with me. 33 I have said these things to you, that in me you may have peace. In the world you will have tribulation. But take heart; I have overcome the world.”"
                       },
                       {
                           "reference":  "Romans 6:12-14",
                           "text":  "Let not sin therefore reign in your mortal body, to make you obey its passions. 13 Do not present your members to sin as instruments for unrighteousness but present yourselves to God as those who have been brought from death to life, and your members to God as instruments for righteousness. 14 For sin will have no dominion over you, since you are not under law but under grace."
                       },
                       {
                           "reference":  "Romans 8:26-39",
                           "text":  "Likewise the Spirit helps us in our weakness. For we do not know what to pray for as we ought, but the Spirit himself intercedes for us with groanings too deep for words. 27 And he who searches hearts knows what is the mind of the Spirit, because the Spirit intercedes for the saints according to the will of God. 28 And we know that for those who love God all things work together for good, for those who are called according to his purpose. 29 For those whom he foreknew he also predestined to be conformed to the image of his Son, in order that he might be the firstborn among many brothers. 30 And those whom he predestined he also called, and those whom he called he also justified, and those whom he justified he also glorified. 31 What then shall we say to these things? If God is for us, who can be against us? 32 He who did not spare his own Son but gave him up for us all, how will he not also with him graciously give us all things?33 Who shall bring any charge against God\u0027s elect? It is God who justifies. 34 Who is to condemn? Christ Jesus is the one who died—more than that, who was raised—who is at the right hand of God, who indeed is interceding for us. 35 Who shall separate us from the love of Christ? Shall tribulation, or distress, or persecution, or famine, or nakedness, or danger, or sword? 36 As it is written,\n“For your sake we are being killed all the day long; we are regarded as sheep to be slaughtered.”\n37 No, in all these things we are more than conquerors through him who loved us. 38 For I am sure that neither death nor life, nor angels nor rulers, nor things present nor things to come, nor powers, 39 nor height nor depth, nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "1 Corinthians 10:8-13",
                           "text":  "We must not indulge in sexual immorality as some of them did, and twenty-three thousand fell in a single day. 9 We must not put Christ to the test, as some of them did and were destroyed by serpents, 10 nor grumble, as some of them did and were destroyed by the Destroyer.11 Now these things happened to them as an example, but they were written down for our instruction, on whom the end of the ages has come. 12 Therefore let anyone who thinks that he stands take heed lest he fall. 13 No temptation has overtaken you that is not common to man. God is faithful, and he will not let you be tempted beyond your ability, but with the temptation he will also provide the way of escape, that you may be able to endure it."
                       },
                       {
                           "reference":  "1 Corinthians 15:50-58",
                           "text":  "I tell you this, brothers: flesh and blood cannot inherit the kingdom of God, nor does the perishable inherit the imperishable. 51 Behold! I tell you a mystery. We shall not all sleep, but we shall all be changed, 52 in a moment, in the twinkling of an eye, at the last trumpet. For the trumpet will sound, and the dead will be raised imperishable, and we shall be changed. 53 For this perishable body must put on the imperishable, and this mortal body must put on immortality. 54 When the perishable puts on the imperishable, and the mortal puts on immortality, then shall come to pass the saying that is written:\n“Death is swallowed up in victory.” 55 “O death, where is your victory? O death, where is your sting?”\n56 The sting of death is sin, and the power of sin is the law. 57 But thanks be to God, who gives us the victory through our Lord Jesus Christ. 58 Therefore, my beloved brothers, be steadfast, immovable, always abounding in the work of the Lord, knowing that in the Lord your labor is not in vain."
                       },
                       {
                           "reference":  "2 Corinthians 2:14",
                           "text":  "But thanks be to God, who in Christ always leads us in triumphal procession, and through us spreads the fragrance of the knowledge of him everywhere. 15 For we are the aroma of Christ to God among those who are being saved and among those who are perishing, 16 to one a fragrance from death to death, to the other a fragrance from life to life. Who is sufficient for these things?"
                       },
                       {
                           "reference":  "Ephesians 6:10-18",
                           "text":  "Finally, be strong in the Lord and in the strength of his might. 11 Put on the whole armor of God, that you may be able to stand against the schemes of the devil. 12 For we do not wrestle against flesh and blood, but against the rulers, against the authorities, against the cosmic powers over this present darkness, against the spiritual forces of evil in the heavenly places. 13 Therefore take up the whole armor of God, that you may be able to withstand in the evil day, and having done all, to stand firm. 14 Stand therefore, having fastened on the belt of truth, and having put on the breastplate of righteousness,15 and, as shoes for your feet, having put on the readiness given by the gospel of peace. 16 In all circumstances take up the shield of faith, with which you can extinguish all the flaming darts of the evil one; 17 and take the helmet of salvation, and the sword of the Spirit, which is the word of God, 18 praying at all times in the Spirit, with all prayer and supplication. To that end, keep alert with all perseverance, making supplication for all the saints."
                       },
                       {
                           "reference":  "Philippians 4:12-13",
                           "text":  "I know how to be brought low, and I know how to abound. In any and every circumstance, I have learned the secret of facing plenty and hunger, abundance and need. 13 I can do all things through him who strengthens me."
                       },
                       {
                           "reference":  "Colossians 2:13-15",
                           "text":  "And you, who were dead in your trespasses and the uncircumcision of your flesh, God made alive together with him, having forgiven us all our trespasses, 14 by canceling the record of debt that stood against us with its legal demands. This he set aside, nailing it to the cross. 15 He disarmed the rulers and authorities and put them to open shame, by triumphing over them in him."
                       },
                       {
                           "reference":  "Hebrews 12:1-2",
                           "text":  "Therefore, since we are surrounded by so great a cloud of witnesses, let us also lay aside every weight, and sin which clings so closely, and let us run with endurance the race that is set before us,2 looking to Jesus, the founder and perfecter of our faith, who for the joy that was set before him endured the cross, despising the shame, and is seated at the right hand of the throne of God."
                       },
                       {
                           "reference":  "James 4:7",
                           "text":  "Submit yourselves therefore to God. Resist the devil, and he will flee from you."
                       },
                       {
                           "reference":  "1 John 4:3-4",
                           "text":  "and every spirit that does not confess Jesus is not from God. This is the spirit of the antichrist, which you heard was coming and now is in the world already. 4 Little children, you are from God and have overcome them, for he who is in you is greater than he who is in the world."
                       },
                       {
                           "reference":  "1 John 5:1-4",
                           "text":  "Everyone who believes that Jesus is the Christ has been born of God, and everyone who loves the Father loves whoever has been born of him. 2 By this we know that we love the children of God, when we love God and obey his commandments. 3 For this is the love of God, that we keep his commandments. And his commandments are not burdensome. 4 For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world—our faith. 5 Who is it that overcomes the world except the one who believes that Jesus is the Son of God?"
                       },
                       {
                           "reference":  "Revelation 3:15-21",
                           "text":  "“‘I know your works: you are neither cold nor hot. Would that you were either cold or hot! 16 So, because you are lukewarm, and neither hot nor cold, I will spit you out of my mouth. 17 For you say, “I am rich, I have prospered, and I need nothing,” not realizing that you are wretched, pitiable, poor, blind, and naked. 18 I counsel you to buy from me gold refined by fire, so that you may be rich, and white garments so that you may clothe yourself and the shame of your nakedness may not be seen, and salve to anoint your eyes, so that you may see. 19 Those whom I love, I reprove and discipline, so be zealous and repent.20 Behold, I stand at the door and knock. If anyone hears my voice and opens the door, I will come in to him and eat with him, and he with me. 21 The one who conquers, I will grant him to sit with me on my throne, as I also conquered and sat down with my Father on his throne. 22 He who has an ear, let him hear what the Spirit says to the churches.’”"
                       },
                       {
                           "reference":  "Revelation 20:1-10",
                           "text":  "Then I saw an angel coming down from heaven, holding in his hand the key to the bottomless pit and a great chain. 2 And he seized the dragon, that ancient serpent, who is the devil and Satan, and bound him for a thousand years, 3 and threw him into the pit, and shut it and sealed it over him, so that he might not deceive the nations any longer, until the thousand years were ended. After that he must be released for a little while. 4 Then I saw thrones and seated on them were those to whom the authority to judge was committed. Also, I saw the souls of those who had been beheaded for the testimony of Jesus and for the word of God, and those who had not worshiped the beast or its image and had not received its mark on their foreheads or their hands. They came to life and reigned with Christ for a thousand years. 5 The rest of the dead did not come to life until the thousand years were ended. This is the first resurrection.6 Blessed and holy is the one who shares in the first resurrection! Over such the second death has no power, but they will be priests of God and of Christ, and they will reign with him for a thousand years.\nThe Defeat of Satan\n7 And when the thousand years are ended, Satan will be released from his prison 8 and will come out to deceive the nations that are at the four corners of the earth, Gog and Magog, to gather them for battle; their number is like the sand of the sea. 9 And they marched up over the broad plain of the earth and surrounded the camp of the saints and the beloved city, but fire came down from heaven and consumed them, 10 and the devil who had deceived them was thrown into the lake of fire and sulfur where the beast and the false prophet were, and they will be tormented day and night forever and ever."
                       },
                       {
                           "reference":  "Revelation 21:7 — The New Heaven and the New Earth",
                           "text":  "Then I saw a new heaven and a new earth, for the first heaven and the first earth had passed away, and the sea was no more. 2 And I saw the holy city, new Jerusalem, coming down out of heaven from God, prepared as a bride adorned for her husband. 3 And I heard a loud voice from the throne saying, “Behold, the dwelling place of God is with man. He will dwell with them, and they will be his people, and God himself will be with them as their God. 4 He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away.” 5 And he who was seated on the throne said, “Behold, I am making all things new.” Also he said, “Write this down, for these words are trustworthy and true.” 6 And he said to me, “It is done! I am the Alpha and the Omega, the beginning and the end. To the thirsty I will give from the spring of the water of life without payment. 7 The one who conquers will have this heritage, and I will be his God and he will be my son. 8 But as for the cowardly, the faithless, the detestable, as for murderers, the sexually immoral, sorcerers, idolaters, and all liars, their portion will be in the lake that burns with fire and sulfur, which is the second death.”"
                       }
                   ]
    },
    {
        "id":  54,
        "number":  54,
        "statement":  "Bearing Fruit",
        "declaration":  "I am Bearing Fruit / Blooming / Growing",
        "stone":  "Watermelon Tourmaline",
        "image":  "Bearing Fruit - Watermelon Tourmaline.png",
        "imagePath":  "assets/gems/gem-54.png",
        "verseCount":  15,
        "verses":  [
                       {
                           "reference":  "Jeremiah 17:7-8",
                           "text":  "“Blessed is the man who trusts in the Lord, whose trust is the Lord.\n8 He is like a tree planted by water, that sends out its roots by the stream, and does not fear when heat comes, for its leaves remain green, and is not anxious in the year of drought, for it does not cease to bear fruit.”"
                       },
                       {
                           "reference":  "Matthew 7:16-20",
                           "text":  "“Beware of false prophets, who come to you in sheep\u0027s clothing but inwardly are ravenous wolves. 16 You will recognize them by their fruits. Are grapes gathered from thornbushes, or figs from thistles? 17 So, every healthy tree bears good fruit, but the diseased tree bears bad fruit. 18 A healthy tree cannot bear bad fruit, nor can a diseased tree bear good fruit. 19 Every tree that does not bear good fruit is cut down and thrown into the fire. 20 Thus you will recognize them by their fruits."
                       },
                       {
                           "reference":  "Matthew 13:3-8, 18-23",
                           "text":  "And he told them many things in parables, saying: “A sower went out to sow. 4 And as he sowed, some seeds fell along the path, and the birds came and devoured them. 5 Other seeds fell on rocky ground, where they did not have much soil, and immediately they sprang up, since they had no depth of soil, 6 but when the sun rose they were scorched. And since they had no root, they withered away. 7 Other seeds fell among thorns, and the thorns grew up and choked them. 8 Other seeds fell on good soil and produced grain, some a hundredfold, some sixty, some thirty.\n“Hear then the parable of the sower: 19 When anyone hears the word of the kingdom and does not understand it, the evil one comes and snatches away what has been sown in his heart. This is what was sown along the path. 20 As for what was sown on rocky ground, this is the one who hears the word and immediately receives it with joy, 21 yet he has no root in himself, but endures for a while, and when tribulation or persecution arises on account of the word, immediately he falls away. 22 As for what was sown among thorns, this is the one who hears the word, but the cares of the world and the deceitfulness of riches choke the word, and it proves unfruitful. 23 As for what was sown on good soil, this is the one who hears the word and understands it. He indeed bears fruit and yields, in one case a hundredfold, in another sixty, and in another thirty.”"
                       },
                       {
                           "reference":  "Luke 3:7-9",
                           "text":  "He (John the Baptist) said therefore to the crowds that came out to be baptized by him, “You brood of vipers! Who warned you to flee from the wrath to come? 8 Bear fruits in keeping with repentance. And do not begin to say to yourselves, ‘We have Abraham as our father.’ For I tell you, God is able from these stones to raise up children for Abraham. 9 Even now the axe is laid to the root of the trees. Every tree therefore that does not bear good fruit is cut down and thrown into the fire.”"
                       },
                       {
                           "reference":  "Luke 6:43-45",
                           "text":  "“For no good tree bears bad fruit, nor again does a bad tree bear good fruit, 44 for each tree is known by its own fruit. For figs are not gathered from thornbushes, nor are grapes picked from a bramble bush. 45 The good person out of the good treasure of his heart produces good, and the evil person out of his evil treasure produces evil, for out of the abundance of the heart his mouth speaks."
                       },
                       {
                           "reference":  "John 12:26",
                           "text":  "Truly, truly, I say to you, unless a grain of wheat falls into the earth and dies, it remains alone; but if it dies, it bears much fruit. 25 Whoever loves his life loses it, and whoever hates his life in this world will keep it for eternal life. 26 If anyone serves me, he must follow me; and where I am, there will my servant be also. If anyone serves me, the Father will honor him."
                       },
                       {
                           "reference":  "John 15:1-17",
                           "text":  "“I am the true vine, and my Father is the vinedresser. 2 Every branch in me that does not bear fruit he takes away, and every branch that does bear fruit he prunes, that it may bear more fruit. 3 Already you are clean because of the word that I have spoken to you.4 Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me. 5 I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing. 6 If anyone does not abide in me, he is thrown away like a branch and withers; and the branches are gathered, thrown into the fire, and burned. 7 If you abide in me, and my words abide in you, ask whatever you wish, and it will be done for you. 8 By this my Father is glorified, that you bear much fruit and so prove to be my disciples. 9 As the Father has loved me, so have I loved you. Abide in my love. 10 If you keep my commandments, you will abide in my love, just as I have kept my Father\u0027s commandments and abide in his love. 11 These things I have spoken to you, that my joy may be in you, and that your joy may be full. 12 “This is my commandment, that you love one another as I have loved you. 13 Greater love has no one than this, that someone lay down his life for his friends. 14 You are my friends if you do what I command you. 15 No longer do I call you servants, for the servant does not know what his master is doing; but I have called you friends, for all that I have heard from my Father I have made known to you. 16 You did not choose me, but I chose you and appointed you that you should go and bear fruit and that your fruit should abide, so that whatever you ask the Father in my name, he may give it to you. 17 These things I command you, so that you will love one another."
                       },
                       {
                           "reference":  "Romans 6:20-23",
                           "text":  "For when you were slaves of sin, you were free in regard to righteousness. 21 But what fruit were you getting at that time from the things of which you are now ashamed? For the end of those things is death. 22 But now that you have been set free from sin and have become slaves of God, the fruit you get leads to sanctification and its end, eternal life.23 For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord."
                       },
                       {
                           "reference":  "Romans 7:4-6",
                           "text":  "Likewise, my brothers, you also have died to the law through the body of Christ, so that you may belong to another, to him who has been raised from the dead, in order that we may bear fruit for God. 5 For while we were living in the flesh, our sinful passions, aroused by the law, were at work in our members to bear fruit for death. 6 But now we are released from the law, having died to that which held us captive, so that we serve in the new way of the Spirit and not in the old way of the written code."
                       },
                       {
                           "reference":  "Galatians 5:19-24",
                           "text":  "Now the works of the flesh are evident: sexual immorality, impurity, sensuality, 20 idolatry, sorcery, enmity, strife, jealousy, fits of anger, rivalries, dissensions, divisions, 21 envy, drunkenness, orgies, and things like these. I warn you, as I warned you before, that those who do such things will not inherit the kingdom of God. 22 But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, 23 gentleness, self-control; against such things there is no law. 24 And those who belong to Christ Jesus have crucified the flesh with its passions and desires."
                       },
                       {
                           "reference":  "Galatians 6:7-10",
                           "text":  "Do not be deceived: God is not mocked, for whatever one sows, that will he also reap. 8 For the one who sows to his own flesh will from the flesh reap corruption, but the one who sows to the Spirit will from the Spirit reap eternal life. 9 And let us not grow weary of doing good, for in due season we will reap, if we do not give up. 10 So then, as we have opportunity, let us do good to everyone, and especially to those who are of the household of faith."
                       },
                       {
                           "reference":  "Philippians 1:9-11",
                           "text":  "And it is my prayer that your love may abound more and more, with knowledge and all discernment, 10 so that you may approve what is excellent, and so be pure and blameless for the day of Christ, 11 filled with the fruit of righteousness that comes through Jesus Christ, to the glory and praise of God."
                       },
                       {
                           "reference":  "Colossians 1:9-12",
                           "text":  "And so, from the day we heard, we have not ceased to pray for you, asking that you may be filled with the knowledge of his will in all spiritual wisdom and understanding, 10 so as to walk in a manner worthy of the Lord, fully pleasing to him: bearing fruit in every good work and increasing in the knowledge of God; 11 being strengthened with all power, according to his glorious might, for all endurance and patience with joy; 12 giving thanks to the Father, who has qualified you to share in the inheritance of the saints in light."
                       },
                       {
                           "reference":  "Hebrews 12:3-11",
                           "text":  "Consider him who endured from sinners such hostility against himself, so that you may not grow weary or fainthearted. 4 In your struggle against sin you have not yet resisted to the point of shedding your blood. 5 And have you forgotten the exhortation that addresses you as sons?\n“My son, do not regard lightly the discipline of the Lord,\nnor be weary when reproved by him.\n6 For the Lord disciplines the one he loves,\nand chastises every son whom he receives.”\n7 It is for discipline that you have to endure. God is treating you as sons. For what son is there whom his father does not discipline? 8 If you are left without discipline, in which all have participated, then you are illegitimate children and not sons. 9 Besides this, we have had earthly fathers who disciplined us and we respected them. Shall we not much more be subject to the Father of spirits and live? 10 For they disciplined us for a short time as it seemed best to them, but he disciplines us for our good, that we may share his holiness.11 For the moment all discipline seems painful rather than pleasant, but later it yields the peaceful fruit of righteousness to those who have been trained by it."
                       },
                       {
                           "reference":  "James 3:17-18",
                           "text":  "But the wisdom from above is first pure, then peaceable, gentle, open to reason, full of mercy and good fruits, impartial and sincere. 18 And a harvest of righteousness is sown in peace by those who make peace."
                       }
                   ]
    },
    {
        "id":  55,
        "number":  55,
        "statement":  "Loving",
        "declaration":  "I am Loving",
        "stone":  "Pink Pearl",
        "image":  "Loving - Pink Pearl.png",
        "imagePath":  "assets/gems/gem-55.png",
        "verseCount":  30,
        "verses":  [
                       {
                           "reference":  "Leviticus 19:17-18",
                           "text":  "“You shall not hate your brother in your heart, but you shall reason frankly with your neighbor, lest you incur sin because of him. 18 You shall not take vengeance or bear a grudge against the sons of your own people, but you shall love your neighbor as yourself: I am the Lord."
                       },
                       {
                           "reference":  "Proverbs 3:3-4",
                           "text":  "Let not steadfast love and faithfulness forsake you; bind them around your neck;\nwrite them on the tablet of your heart.\n4 So you will find favor and good success in the sight of God and man."
                       },
                       {
                           "reference":  "Proverbs 10:12",
                           "text":  "Hatred stirs up strife, but love covers all offenses."
                       },
                       {
                           "reference":  "Proverbs 17:9",
                           "text":  "Whoever covers an offense seeks love, but he who repeats a matter separates close friends."
                       },
                       {
                           "reference":  "Matthew 5:43-48",
                           "text":  "“You have heard that it was said, ‘You shall love your neighbor and hate your enemy.’ 44 But I say to you, Love your enemies and pray for those who persecute you, 45 so that you may be sons of your Father who is in heaven. For he makes his sun rise on the evil and on the good, and sends rain on the just and on the unjust.46 For if you love those who love you, what reward do you have? Do not even the tax collectors do the same? 47 And if you greet only your brothers, what more are you doing than others? Do not even the Gentiles do the same? 48 You therefore must be perfect, as your heavenly Father is perfect."
                       },
                       {
                           "reference":  "Matthew 22:36-40",
                           "text":  "“Teacher, which is the great commandment in the Law?” 37 And he said to him, “You shall love the Lord your God with all your heart and with all your soul and with all your mind. 38 This is the great and first commandment. 39 And a second is like it: You shall love your neighbor as yourself. 40 On these two commandments depend all the Law and the Prophets.”"
                       },
                       {
                           "reference":  "Mark 12:28-33",
                           "text":  "And one of the scribes came up and heard them disputing with one another, and seeing that he answered them well, asked him, “Which commandment is the most important of all?” 29 Jesus answered, “The most important is, ‘Hear, O Israel: The Lord our God, the Lord is one. 30 And you shall love the Lord your God with all your heart and with all your soul and with all your mind and with all your strength.’ 31 The second is this: ‘You shall love your neighbor as yourself.’ There is no other commandment greater than these.” 32 And the scribe said to him, “You are right, Teacher. You have truly said that he is one, and there is no other besides him.33 And to love him with all the heart and with all the understanding and with all the strength, and to love one\u0027s neighbor as oneself, is much more than all whole burnt offerings and sacrifices.”"
                       },
                       {
                           "reference":  "Luke 6:27-36",
                           "text":  "“But I say to you who hear, Love your enemies, do good to those who hate you,28 bless those who curse you, pray for those who abuse you. 29 To one who strikes you on the cheek, offer the other also, and from one who takes away your cloak do not withhold your tunic either. 30 Give to everyone who begs from you, and from one who takes away your goods do not demand them back. 31 And as you wish that others would do to you, do so to them. 32 “If you love those who love you, what benefit is that to you? For even sinners love those who love them. 33 And if you do good to those who do good to you, what benefit is that to you? For even sinners do the same. 34 And if you lend to those from whom you expect to receive, what credit is that to you? Even sinners lend to sinners, to get back the same amount. 35 But love your enemies, and do good, and lend, expecting nothing in return, and your reward will be great, and you will be sons of the Most High, for he is kind to the ungrateful and the evil. 36 Be merciful, even as your Father is merciful."
                       },
                       {
                           "reference":  "Luke 10:25-37",
                           "text":  "And behold, a lawyer stood up to put him to the test, saying, “Teacher, what shall I do to inherit eternal life?” 26 He said to him, “What is written in the Law? How do you read it?” 27 And he answered, “You shall love the Lord your God with all your heart and with all your soul and with all your strength and with all your mind, and your neighbor as yourself.” 28 And he said to him, “You have answered correctly; do this, and you will live.” 29 But he, desiring to justify himself, said to Jesus, “And who is my neighbor?”30 Jesus replied, “A man was going down from Jerusalem to Jericho, and he fell among robbers, who stripped him and beat him and departed, leaving him half dead. 31 Now by chance a priest was going down that road, and when he saw him he passed by on the other side. 32 So likewise a Levite, when he came to the place and saw him, passed by on the other side. 33 But a Samaritan, as he journeyed, came to where he was, and when he saw him, he had compassion. 34 He went to him and bound up his wounds, pouring on oil and wine. Then he set him on his own animal and brought him to an inn and took care of him. 35 And the next day he took out two denarii and gave them to the innkeeper, saying, ‘Take care of him, and whatever more you spend, I will repay you when I come back.’ 36 Which of these three, do you think, proved to be a neighbor to the man who fell among the robbers?” 37 He said, “The one who showed him mercy.” And Jesus said to him, “You go, and do likewise.”"
                       },
                       {
                           "reference":  "John 13:34-35",
                           "text":  "A new commandment I give to you, that you love one another: just as I have loved you, you also are to love one another. 35 By this all people will know that you are my disciples, if you have love for one another.”"
                       },
                       {
                           "reference":  "John 15:12-13",
                           "text":  "“This is my commandment, that you love one another as I have loved you.13 Greater love has no one than this, that someone lay down his life for his friends. 14 You are my friends if you do what I command you. 15 No longer do I call you servants, for the servant does not know what his master is doing; but I have called you friends, for all that I have heard from my Father I have made known to you. 16 You did not choose me, but I chose you and appointed you that you should go and bear fruit and that your fruit should abide, so that whatever you ask the Father in my name, he may give it to you. 17 These things I command you, so that you will love one another."
                       },
                       {
                           "reference":  "Romans 12:9-10",
                           "text":  "Let love be genuine. Abhor what is evil; hold fast to what is good. 10 Love one another with brotherly affection. Outdo one another in showing honor."
                       },
                       {
                           "reference":  "Romans 13:8-10",
                           "text":  "Owe no one anything, except to love each other, for the one who loves another has fulfilled the law. 9 For the commandments, “You shall not commit adultery, You shall not murder, You shall not steal, You shall not covet,” and any other commandment, are summed up in this word: “You shall love your neighbor as yourself.” 10 Love does no wrong to a neighbor; therefore love is the fulfilling of the law."
                       },
                       {
                           "reference":  "1 Corinthians 13:1-13",
                           "text":  "If I speak in the tongues of men and of angels, but have not love, I am a noisy gong or a clanging cymbal. 2 And if I have prophetic powers, and understand all mysteries and all knowledge, and if I have all faith, so as to remove mountains, but have not love, I am nothing. 3 If I give away all I have, and if I deliver up my body to be burned, but have not love, I gain nothing. 4 Love is patient and kind; love does not envy or boast; it is not arrogant 5 or rude. It does not insist on its own way; it is not irritable or resentful; 6 it does not rejoice at wrongdoing, but rejoices with the truth. 7 Love bears all things, believes all things, hopes all things, endures all things. 8 Love never ends. As for prophecies, they will pass away; as for tongues, they will cease; as for knowledge, it will pass away. 9 For we know in part and we prophesy in part, 10 but when the perfect comes, the partial will pass away. 11 When I was a child, I spoke like a child, I thought like a child, I reasoned like a child. When I became a man, I gave up childish ways. 12 For now we see in a mirror dimly, but then face to face. Now I know in part; then I shall know fully, even as I have been fully known. 13 So now faith, hope, and love abide, these three; but the greatest of these is love."
                       },
                       {
                           "reference":  "1 Corinthians 16:14",
                           "text":  "Let all that you do be done in love."
                       },
                       {
                           "reference":  "Galatians 5:13-15",
                           "text":  "For you were called to freedom, brothers. Only do not use your freedom as an opportunity for the flesh, but through love serve one another. 14 For the whole law is fulfilled in one word: “You shall love your neighbor as yourself.” 15 But if you bite and devour one another, watch out that you are not consumed by one another."
                       },
                       {
                           "reference":  "Galatians 5:22-23",
                           "text":  "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, 23 gentleness, self-control; against such things there is no law."
                       },
                       {
                           "reference":  "Ephesians 4:1-3",
                           "text":  "I therefore, a prisoner for the Lord, urge you to walk in a manner worthy of the calling to which you have been called, 2 with all humility and gentleness, with patience, bearing with one another in love, 3 eager to maintain the unity of the Spirit in the bond of peace."
                       },
                       {
                           "reference":  "Ephesians 5:2",
                           "text":  "And walk in love, as Christ loved us and gave himself up for us, a fragrant offering and sacrifice to God."
                       },
                       {
                           "reference":  "Ephesians 5:25-33",
                           "text":  "Husbands, love your wives, as Christ loved the church and gave himself up for her, 26 that he might sanctify her, having cleansed her by the washing of water with the word, 27 so that he might present the church to himself in splendor, without spot or wrinkle or any such thing, that she might be holy and without blemish. 28 In the same way husbands should love their wives as their own bodies. He who loves his wife loves himself. 29 For no one ever hated his own flesh, but nourishes and cherishes it, just as Christ does the church, 30 because we are members of his body. 31 “Therefore a man shall leave his father and mother and hold fast to his wife, and the two shall become one flesh.” 32 This mystery is profound, and I am saying that it refers to Christ and the church. 33 However, let each one of you love his wife as himself, and let the wife see that she respects her husband."
                       },
                       {
                           "reference":  "Philippians 2:1-4",
                           "text":  "So if there is any encouragement in Christ, any comfort from love, any participation in the Spirit, any affection and sympathy, 2 complete my joy by being of the same mind, having the same love, being in full accord and of one mind. 3 Do nothing from selfish ambition or conceit, but in humility count others more significant than yourselves. 4 Let each of you look not only to his own interests, but also to the interests of others."
                       },
                       {
                           "reference":  "Colossians 3:12-14",
                           "text":  "Put on then, as God\u0027s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience, 13 bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive. 14 And above all these put on love, which binds everything together in perfect harmony."
                       },
                       {
                           "reference":  "1 Thessalonians 3:11-13",
                           "text":  "Now may our God and Father himself, and our Lord Jesus, direct our way to you,12 and may the Lord make you increase and abound in love for one another and for all, as we do for you, 13 so that he may establish your hearts blameless in holiness before our God and Father, at the coming of our Lord Jesus with all his saints."
                       },
                       {
                           "reference":  "Hebrews 10:24-25",
                           "text":  "And let us consider how to stir up one another to love and good works, 25 not neglecting to meet together, as is the habit of some, but encouraging one another, and all the more as you see the Day drawing near."
                       },
                       {
                           "reference":  "1 Peter 1:22",
                           "text":  "Having purified your souls by your obedience to the truth for a sincere brotherly love, love one another earnestly from a pure heart"
                       },
                       {
                           "reference":  "1 Peter 4:8",
                           "text":  "Above all, keep loving one another earnestly, since love covers a multitude of sins."
                       },
                       {
                           "reference":  "1 John 3:16-18",
                           "text":  "By this we know love, that he laid down his life for us, and we ought to lay down our lives for the brothers. 17 But if anyone has the world\u0027s goods and sees his brother in need, yet closes his heart against him, how does God\u0027s love abide in him? 18 Little children, let us not love in word or talk but in deed and in truth."
                       },
                       {
                           "reference":  "1 John 3:23",
                           "text":  "And this is his commandment, that we believe in the name of his Son Jesus Christ and love one another, just as he has commanded us."
                       },
                       {
                           "reference":  "1 John 4:7-12",
                           "text":  "Beloved, let us love one another, for love is from God, and whoever loves has been born of God and knows God. 8 Anyone who does not love does not know God, because God is love. 9 In this the love of God was made manifest among us, that God sent his only Son into the world, so that we might live through him. 10 In this is love, not that we have loved God but that he loved us and sent his Son to be the propitiation for our sins. 11 Beloved, if God so loved us, we also ought to love one another. 12 No one has ever seen God; if we love one another, God abides in us and his love is perfected in us."
                       },
                       {
                           "reference":  "1 John 4:19-21",
                           "text":  "We love because he first loved us. 20 If anyone says, “I love God,” and hates his brother, he is a liar; for he who does not love his brother whom he has seen cannot love God whom he has not seen. 21 And this commandment we have from him: whoever loves God must also love his brother."
                       }
                   ]
    },
    {
        "id":  56,
        "number":  56,
        "statement":  "Peacemaker",
        "declaration":  "I am a Peacemaker",
        "stone":  "Moldavite",
        "image":  "Peacemaker - Moldavite.png",
        "imagePath":  "assets/gems/gem-56.png",
        "verseCount":  10,
        "verses":  [
                       {
                           "reference":  "Psalm 34:14",
                           "text":  "Turn away from evil and do good; seek peace and pursue it."
                       },
                       {
                           "reference":  "Matthew 5:9",
                           "text":  "“Blessed are the peacemakers, for they shall be called sons of God."
                       },
                       {
                           "reference":  "Romans 12:18",
                           "text":  "If possible, so far as it depends on you, live peaceably with all."
                       },
                       {
                           "reference":  "Romans 14:17-19",
                           "text":  "For the kingdom of God is not a matter of eating and drinking but of righteousness and peace and joy in the Holy Spirit. 18 Whoever thus serves Christ is acceptable to God and approved by men. 19 So then let us pursue what makes for peace and for mutual upbuilding."
                       },
                       {
                           "reference":  "Ephesians 4:3",
                           "text":  "I therefore, a prisoner for the Lord, urge you to walk in a manner worthy of the calling to which you have been called, 2 with all humility and gentleness, with patience, bearing with one another in love, 3 eager to maintain the unity of the Spirit in the bond of peace."
                       },
                       {
                           "reference":  "Philippians 4:4-7",
                           "text":  "Rejoice in the Lord always; again I will say, rejoice. 5 Let your reasonableness be known to everyone. The Lord is at hand; 6 do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. 7 And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus."
                       },
                       {
                           "reference":  "Colossians 3:12-17",
                           "text":  "Put on then, as God\u0027s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience, 13 bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive. 14 And above all these put on love, which binds everything together in perfect harmony. 15 And let the peace of Christ rule in your hearts, to which indeed you were called in one body. And be thankful. 16 Let the word of Christ dwell in you richly, teaching and admonishing one another in all wisdom, singing psalms and hymns and spiritual songs, with thankfulness in your hearts to God. 17 And whatever you do, in word or deed, do everything in the name of the Lord Jesus, giving thanks to God the Father through him."
                       },
                       {
                           "reference":  "Hebrews 12:14",
                           "text":  "Strive for peace with everyone, and for the holiness without which no one will see the Lord."
                       },
                       {
                           "reference":  "James 3:17-18",
                           "text":  "But the wisdom from above is first pure, then peaceable, gentle, open to reason, full of mercy and good fruits, impartial and sincere. 18 And a harvest of righteousness is sown in peace by those who make peace."
                       },
                       {
                           "reference":  "1 Peter 3:10-11",
                           "text":  "For “Whoever desires to love life and see good days, let him keep his tongue from evil and his lips from speaking deceit; 11 let him turn away from evil and do good; let him seek peace and pursue it."
                       }
                   ]
    },
    {
        "id":  57,
        "number":  57,
        "statement":  "Patient",
        "declaration":  "I am Patient",
        "stone":  "Geode",
        "image":  "Patient - Geode.png",
        "imagePath":  "assets/gems/gem-57.png",
        "verseCount":  17,
        "verses":  [
                       {
                           "reference":  "Psalm 27:13-14",
                           "text":  "I believe that I shall look upon the goodness of the Lord in the land of the living!\n14 Wait for the Lord; be strong, and let your heart take courage; wait for the Lord!"
                       },
                       {
                           "reference":  "Psalm 37:7-9",
                           "text":  "Be still before the Lord and wait patiently for him; fret not yourself over the one who prospers in his way, over the man who carries out evil devices!\n8 Refrain from anger, and forsake wrath!\nFret not yourself; it tends only to evil.\n9 For the evildoers shall be cut off, but those who wait for the Lord shall inherit the land."
                       },
                       {
                           "reference":  "Psalm 40:1",
                           "text":  "I waited patiently for the Lord; he inclined to me and heard my cry."
                       },
                       {
                           "reference":  "Isaiah 30:18",
                           "text":  "Therefore the Lord waits to be gracious to you, and therefore he exalts himself to show mercy to you.\nFor the Lord is a God of justice; blessed are all those who wait for him."
                       },
                       {
                           "reference":  "Isaiah 40:31",
                           "text":  "but they who wait for the Lord shall renew their strength; they shall mount up with wings like eagles;\nthey shall run and not be weary; they shall walk and not faint."
                       },
                       {
                           "reference":  "Lamentations 3:25-26",
                           "text":  "The Lord is good to those who wait for him, to the soul who seeks him.\n26 It is good that one should wait quietly for the salvation of the Lord."
                       },
                       {
                           "reference":  "Luke 8:15",
                           "text":  "As for that in the good soil, they are those who, hearing the word, hold it fast in an honest and good heart, and bear fruit with patience."
                       },
                       {
                           "reference":  "Romans 8:18-25",
                           "text":  "For I consider that the sufferings of this present time are not worth comparing with the glory that is to be revealed to us. 19 For the creation waits with eager longing for the revealing of the sons of God. 20 For the creation was subjected to futility, not willingly, but because of him who subjected it, in hope 21 that the creation itself will be set free from its bondage to corruption and obtain the freedom of the glory of the children of God. 22 For we know that the whole creation has been groaning together in the pains of childbirth until now. 23 And not only the creation, but we ourselves, who have the firstfruits of the Spirit, groan inwardly as we wait eagerly for adoption as sons, the redemption of our bodies. 24 For in this hope we were saved. Now hope that is seen is not hope. For who hopes for what he sees? 25 But if we hope for what we do not see, we wait for it with patience."
                       },
                       {
                           "reference":  "Romans 12:12",
                           "text":  "Rejoice in hope, be patient in tribulation, be constant in prayer."
                       },
                       {
                           "reference":  "1 Corinthians 13:4",
                           "text":  "Love is patient and kind; love does not envy or boast; it is not arrogant 5 or rude. It does not insist on its own way; it is not irritable or resentful; 6 it does not rejoice at wrongdoing, but rejoices with the truth. 7 Love bears all things, believes all things, hopes all things, endures all things."
                       },
                       {
                           "reference":  "Galatians 5:22-23",
                           "text":  "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness,23 gentleness, self-control; against such things there is no law."
                       },
                       {
                           "reference":  "Galatians 6:9",
                           "text":  "And let us not grow weary of doing good, for in due season we will reap, if we do not give up."
                       },
                       {
                           "reference":  "Ephesians 4:1-3",
                           "text":  "I therefore, a prisoner for the Lord, urge you to walk in a manner worthy of the calling to which you have been called, 2 with all humility and gentleness, with patience, bearing with one another in love."
                       },
                       {
                           "reference":  "Colossians 3:12-13",
                           "text":  "Put on then, as God\u0027s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience, 13 bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive."
                       },
                       {
                           "reference":  "2 Timothy 4:2",
                           "text":  "preach the word; be ready in season and out of season; reprove, rebuke, and exhort, with complete patience and teaching."
                       },
                       {
                           "reference":  "Hebrews 6:13-15",
                           "text":  "For when God made a promise to Abraham, since he had no one greater by whom to swear, he swore by himself, 14 saying, “Surely I will bless you and multiply you.” 15 And thus Abraham, having patiently waited, obtained the promise."
                       },
                       {
                           "reference":  "James 5:7-11",
                           "text":  "Be patient, therefore, brothers, until the coming of the Lord. See how the farmer waits for the precious fruit of the earth, being patient about it, until it receives the early and the late rains. 8 You also, be patient. Establish your hearts, for the coming of the Lord is at hand. 9 Do not grumble against one another, brothers, so that you may not be judged; behold, the Judge is standing at the door. 10 As an example of suffering and patience, brothers, take the prophets who spoke in the name of the Lord. 11 Behold, we consider those blessed who remained steadfast. You have heard of the steadfastness of Job, and you have seen the purpose of the Lord, how the Lord is compassionate and merciful."
                       }
                   ]
    },
    {
        "id":  58,
        "number":  58,
        "statement":  "Kind",
        "declaration":  "I am Kind",
        "stone":  "Turquoise",
        "image":  "Kind - Turquoise.png",
        "imagePath":  "assets/gems/gem-58.png",
        "verseCount":  19,
        "verses":  [
                       {
                           "reference":  "Proverbs 21:21",
                           "text":  "Whoever pursues righteousness and kindness will find life, righteousness, and honor."
                       },
                       {
                           "reference":  "Proverbs 31:26",
                           "text":  "She opens her mouth with wisdom, and the teaching of kindness is on her tongue."
                       },
                       {
                           "reference":  "Zechariah 7:9-10",
                           "text":  "“Thus says the Lordof hosts, Render true judgments, show kindness and mercy to one another,10 do not oppress the widow, the fatherless, the sojourner, or the poor, and let none of you devise evil against another in your heart.”"
                       },
                       {
                           "reference":  "Micah 6:6-8",
                           "text":  "“With what shall I come before the Lord, and bow myself before God on high?\nShall I come before him with burnt offerings, with calves a year old?\n7 Will the Lord be pleased with thousands of rams, with ten thousands of rivers of oil?\nShall I give my firstborn for my transgression, the fruit of my body for the sin of my soul?”\n8 He has told you, O man, what is good; and what does the Lord require of you\nbut to do justice, and to love kindness, and to walk humbly with your God?"
                       },
                       {
                           "reference":  "Matthew 7:12",
                           "text":  "“So whatever you wish that others would do to you, do also to them, for this is the Law and the Prophets."
                       },
                       {
                           "reference":  "Luke 6:32-35",
                           "text":  "“If you love those who love you, what benefit is that to you? For even sinners love those who love them. 33 And if you do good to those who do good to you, what benefit is that to you? For even sinners do the same.34 And if you lend to those from whom you expect to receive, what credit is that to you? Even sinners lend to sinners, to get back the same amount.35 But love your enemies, and do good, and lend, expecting nothing in return, and your reward will be great, and you will be sons of the Most High, for he is kind to the ungrateful and the evil. 36 Be merciful, even as your Father is merciful."
                       },
                       {
                           "reference":  "Luke 10:25-35 — The Parable of the Good Samaritan",
                           "text":  "And behold, a lawyer stood up to put him to the test, saying, “Teacher, what shall I do to inherit eternal life?” 26 He said to him, “What is written in the Law? How do you read it?” 27 And he answered, “You shall love the Lord your God with all your heart and with all your soul and with all your strength and with all your mind, and your neighbor as yourself.” 28 And he said to him, “You have answered correctly; do this, and you will live.” 29 But he, desiring to justify himself, said to Jesus, “And who is my neighbor?”30 Jesus replied, “A man was going down from Jerusalem to Jericho, and he fell among robbers, who stripped him and beat him and departed, leaving him half dead. 31 Now by chance a priest was going down that road, and when he saw him he passed by on the other side. 32 So likewise a Levite, when he came to the place and saw him, passed by on the other side. 33 But a Samaritan, as he journeyed, came to where he was, and when he saw him, he had compassion. 34 He went to him and bound up his wounds, pouring on oil and wine. Then he set him on his own animal and brought him to an inn and took care of him. 35 And the next day he took out two denarii and gave them to the innkeeper, saying, ‘Take care of him, and whatever more you spend, I will repay you when I come back.’ 36 Which of these three, do you think, proved to be a neighbor to the man who fell among the robbers?” 37 He said, “The one who showed him mercy.” And Jesus said to him, “You go, and do likewise.”"
                       },
                       {
                           "reference":  "1 Corinthians 13:4-7",
                           "text":  "Love is patient and kind; love does not envy or boast; it is not arrogant."
                       },
                       {
                           "reference":  "2 Corinthians 1:3-4",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ, the Father of mercies and God of all comfort, 4 who comforts us in all our affliction, so that we may be able to comfort those who are in any affliction, with the comfort with which we ourselves are comforted by God."
                       },
                       {
                           "reference":  "2 Corinthians 6:4-6",
                           "text":  "but as servants of God we commend ourselves in every way: by great endurance, in afflictions, hardships, calamities, 5 beatings, imprisonments, riots, labors, sleepless nights, hunger; 6 by purity, knowledge, patience, kindness, the Holy Spirit, genuine love."
                       },
                       {
                           "reference":  "Galatians 5:22",
                           "text":  "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, 23 gentleness, self-control; against such things there is no law."
                       },
                       {
                           "reference":  "Galatians 6:2",
                           "text":  "Bear one another\u0027s burdens, and so fulfill the law of Christ."
                       },
                       {
                           "reference":  "Galatians 6:10",
                           "text":  "So then, as we have opportunity, let us do good to everyone, and especially to those who are of the household of faith."
                       },
                       {
                           "reference":  "Ephesians 4:15",
                           "text":  "Rather, speaking the truth in love, we are to grow up in every way into him who is the head, into Christ."
                       },
                       {
                           "reference":  "Ephesians 4:31-32",
                           "text":  "Let all bitterness and wrath and anger and clamor and slander be put away from you, along with all malice. 32 Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you."
                       },
                       {
                           "reference":  "Colossians 3:12",
                           "text":  "Put on then, as God\u0027s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience."
                       },
                       {
                           "reference":  "James 1:27",
                           "text":  "Religion that is pure and undefiled before God the Father is this: to visit orphans and widows in their affliction, and to keep oneself unstained from the world."
                       },
                       {
                           "reference":  "2 Timothy 2:24-25",
                           "text":  "And the Lord\u0027s servant must not be quarrelsome but kind to everyone, able to teach, patiently enduring evil, 25 correcting his opponents with gentleness. God may perhaps grant them repentance leading to a knowledge of the truth."
                       },
                       {
                           "reference":  "1 John 3:17",
                           "text":  "But if anyone has the world\u0027s goods and sees his brother in need, yet closes his heart against him, how does God\u0027s love abide in him?"
                       }
                   ]
    },
    {
        "id":  59,
        "number":  59,
        "statement":  "Self-Controlled",
        "declaration":  "I am Self-Controlled",
        "stone":  "Tiger’s Eye",
        "image":  "Self-Controlled - Tiger_s Eye.png",
        "imagePath":  "assets/gems/gem-59.png",
        "verseCount":  27,
        "verses":  [
                       {
                           "reference":  "Psalm 141:3-4",
                           "text":  "Set a guard, O Lord, over my mouth; keep watch over the door of my lips!\n4 Do not let my heart incline to any evil, to busy myself with wicked deeds"
                       },
                       {
                           "reference":  "Proverbs 13:3",
                           "text":  "Whoever guards his mouth preserves his life; he who opens wide his lips comes to ruin."
                       },
                       {
                           "reference":  "Proverbs 16:32",
                           "text":  "Whoever is slow to anger is better than the mighty, and he who rules his spirit than he who takes a city."
                       },
                       {
                           "reference":  "Proverbs 18:20-21",
                           "text":  "From the fruit of a man\u0027s mouth his stomach is satisfied; he is satisfied by the yield of his lips.\n21 Death and life are in the power of the tongue, and those who love it will eat its fruits."
                       },
                       {
                           "reference":  "Proverbs 21:23",
                           "text":  "Whoever keeps his mouth and his tongue keeps himself out of trouble."
                       },
                       {
                           "reference":  "Proverbs 25:28",
                           "text":  "A man without self-control is like a city broken into and left without walls."
                       },
                       {
                           "reference":  "Proverbs 29:11",
                           "text":  "A fool gives full vent to his spirit, but a wise man quietly holds it back."
                       },
                       {
                           "reference":  "Ecclesiastes 7:9",
                           "text":  "Be not quick in your spirit to become angry, for anger lodges in the heart of fools."
                       },
                       {
                           "reference":  "Matthew 5:27-30",
                           "text":  "“You have heard that it was said, ‘You shall not commit adultery.’ 28 But I say to you that everyone who looks at a woman with lustful intent has already committed adultery with her in his heart. 29 If your right eye causes you to sin, tear it out and throw it away. For it is better that you lose one of your members than that your whole body be thrown into hell. 30 And if your right hand causes you to sin, cut it off and throw it away. For it is better that you lose one of your members than that your whole body go into hell."
                       },
                       {
                           "reference":  "Matthew 12:36-37",
                           "text":  "I tell you, on the day of judgment people will give account for every careless word they speak, 37 for by your words you will be justified, and by your words you will be condemned.”"
                       },
                       {
                           "reference":  "Romans 6:12-14",
                           "text":  "Let not sin therefore reign in your mortal body, to make you obey its passions. 13 Do not present your members to sin as instruments for unrighteousness, but present yourselves to God as those who have been brought from death to life, and your members to God as instruments for righteousness. 14 For sin will have no dominion over you, since you are not under law but under grace."
                       },
                       {
                           "reference":  "Romans 8:5-8",
                           "text":  "For those who live according to the flesh set their minds on the things of the flesh, but those who live according to the Spirit set their minds on the things of the Spirit. 6 For to set the mind on the flesh is death, but to set the mind on the Spirit is life and peace. 7 For the mind that is set on the flesh is hostile to God, for it does not submit to God\u0027s law; indeed, it cannot. 8 Those who are in the flesh cannot please God."
                       },
                       {
                           "reference":  "Romans 13:14",
                           "text":  "The night is far gone; the day is at hand. So then let us cast off the works of darkness and put on the armor of light. 13 Let us walk properly as in the daytime, not in orgies and drunkenness, not in sexual immorality and sensuality, not in quarreling and jealousy. 14 But put on the Lord Jesus Christ, and make no provision for the flesh, to gratify its desires."
                       },
                       {
                           "reference":  "1 Corinthians 6:12-20",
                           "text":  "“All things are lawful for me,” but not all things are helpful. “All things are lawful for me,” but I will not be dominated by anything. 13 “Food is meant for the stomach and the stomach for food”—and God will destroy both one and the other. The body is not meant for sexual immorality, but for the Lord, and the Lord for the body. 14 And God raised the Lord and will also raise us up by his power. 15 Do you not know that your bodies are members of Christ? Shall I then take the members of Christ and make them members of a prostitute? Never! 16 Or do you not know that he who is joined to a prostitute becomes one body with her? For, as it is written, “The two will become one flesh.”17 But he who is joined to the Lord becomes one spirit with him. 18 Flee from sexual immorality. Every other sin a person commits is outside the body, but the sexually immoral person sins against his own body. 19 Or do you not know that your body is a temple of the Holy Spirit within you, whom you have from God? You are not your own, 20 for you were bought with a price. So glorify God in your body."
                       },
                       {
                           "reference":  "1 Corinthians 9:24-27",
                           "text":  "Do you not know that in a race all the runners run, but only one receives the prize? So run that you may obtain it. 25 Every athlete exercises self-control in all things. They do it to receive a perishable wreath, but we an imperishable. 26 So I do not run aimlessly; I do not box as one beating the air.27 But I discipline my body and keep it under control, lest after preaching to others I myself should be disqualified."
                       },
                       {
                           "reference":  "1 Corinthians 10:13",
                           "text":  "No temptation has overtaken you that is not common to man. God is faithful, and he will not let you be tempted beyond your ability, but with the temptation he will also provide the way of escape, that you may be able to endure it."
                       },
                       {
                           "reference":  "Galatians 5:16-24",
                           "text":  "But I say, walk by the Spirit, and you will not gratify the desires of the flesh.17 For the desires of the flesh are against the Spirit, and the desires of the Spirit are against the flesh, for these are opposed to each other, to keep you from doing the things you want to do. 18 But if you are led by the Spirit, you are not under the law. 19 Now the works of the flesh are evident: sexual immorality, impurity, sensuality, 20 idolatry, sorcery, enmity, strife, jealousy, fits of anger, rivalries, dissensions, divisions, 21 envy, drunkenness, orgies, and things like these. I warn you, as I warned you before, that those who do such things will not inherit the kingdom of God. 22 But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, 23 gentleness, self-control; against such things there is no law. 24 And those who belong to Christ Jesus have crucified the flesh with its passions and desires."
                       },
                       {
                           "reference":  "Ephesians 5:15-21",
                           "text":  "Look carefully then how you walk, not as unwise but as wise, 16 making the best use of the time, because the days are evil. 17 Therefore do not be foolish, but understand what the will of the Lord is. 18 And do not get drunk with wine, for that is debauchery, but be filled with the Spirit, 19 addressing one another in psalms and hymns and spiritual songs, singing and making melody to the Lord with your heart, 20 giving thanks always and for everything to God the Father in the name of our Lord Jesus Christ, 21 submitting to one another out of reverence for Christ."
                       },
                       {
                           "reference":  "1 Thessalonians 4:3-8",
                           "text":  "For this is the will of God, your sanctification: that you abstain from sexual immorality; 4 that each one of you know how to control his own body in holiness and honor, 5 not in the passion of lust like the Gentiles who do not know God; 6 that no one transgress and wrong his brother in this matter, because the Lord is an avenger in all these things, as we told you beforehand and solemnly warned you. 7 For God has not called us for impurity, but in holiness. 8 Therefore whoever disregards this, disregards not man but God, who gives his Holy Spirit to you."
                       },
                       {
                           "reference":  "1 Timothy 3:1-5",
                           "text":  "The saying is trustworthy: If anyone aspires to the office of overseer, he desires a noble task. 2 Therefore an overseer must be above reproach, the husband of one wife, sober-minded, self-controlled, respectable, hospitable, able to teach, 3 not a drunkard, not violent but gentle, not quarrelsome, not a lover of money. 4 He must manage his own household well, with all dignity keeping his children submissive, 5 for if someone does not know how to manage his own household, how will he care for God\u0027s church?"
                       },
                       {
                           "reference":  "Titus 1:5-9",
                           "text":  "This is why I left you in Crete, so that you might put what remained into order, and appoint elders in every town as I directed you— 6 if anyone is above reproach, the husband of one wife, and his children are believers and not open to the charge of debauchery or insubordination. 7 For an overseer, as God\u0027s steward, must be above reproach. He must not be arrogant or quick-tempered or a drunkard or violent or greedy for gain, 8 but hospitable, a lover of good, self-controlled, upright, holy, and disciplined.9 He must hold firm to the trustworthy word as taught, so that he may be able to give instruction in sound doctrine and also to rebuke those who contradict it."
                       },
                       {
                           "reference":  "Titus 2:1-8",
                           "text":  "But as for you, teach what accords with sound doctrine. 2 Older men are to be sober-minded, dignified, self-controlled, sound in faith, in love, and in steadfastness. 3 Older women likewise are to be reverent in behavior, not slanderers or slaves to much wine. They are to teach what is good, 4 and so train the young women to love their husbands and children, 5 to be self-controlled, pure, working at home, kind, and submissive to their own husbands, that the word of God may not be reviled. 6 Likewise, urge the younger men to be self-controlled. 7 Show yourself in all respects to be a model of good works, and in your teaching show integrity, dignity, 8 and sound speech that cannot be condemned, so that an opponent may be put to shame, having nothing evil to say about us."
                       },
                       {
                           "reference":  "Hebrews 4:15-16",
                           "text":  "Since then we have a great high priest who has passed through the heavens, Jesus, the Son of God, let us hold fast our confession. 15 For we do not have a high priest who is unable to sympathize with our weaknesses, but one who in every respect has been tempted as we are, yet without sin. 16 Let us then with confidence draw near to the throne of grace, that we may receive mercy and find grace to help in time of need."
                       },
                       {
                           "reference":  "James 1:19-20",
                           "text":  "Know this, my beloved brothers: let every person be quick to hear, slow to speak, slow to anger; 20 for the anger of man does not produce the righteousness of God. 21 Therefore put away all filthiness and rampant wickedness and receive with meekness the implanted word, which is able to save your souls."
                       },
                       {
                           "reference":  "James 3:1-18",
                           "text":  "Not many of you should become teachers, my brothers, for you know that we who teach will be judged with greater strictness. 2 For we all stumble in many ways. And if anyone does not stumble in what he says, he is a perfect man, able also to bridle his whole body. 3 If we put bits into the mouths of horses so that they obey us, we guide their whole bodies as well. 4 Look at the ships also: though they are so large and are driven by strong winds, they are guided by a very small rudder wherever the will of the pilot directs. 5 So also the tongue is a small member, yet it boasts of great things.\nHow great a forest is set ablaze by such a small fire! 6 And the tongue is a fire, a world of unrighteousness. The tongue is set among our members, staining the whole body, setting on fire the entire course of life, and set on fire by hell. 7 For every kind of beast and bird, of reptile and sea creature, can be tamed and has been tamed by mankind, 8 but no human being can tame the tongue. It is a restless evil, full of deadly poison. 9 With it we bless our Lord and Father, and with it we curse people who are made in the likeness of God. 10 From the same mouth come blessing and cursing. My brothers, these things ought not to be so. 11 Does a spring pour forth from the same opening both fresh and salt water? 12 Can a fig tree, my brothers, bear olives, or a grapevine produce figs? Neither can a salt pond yield fresh water."
                       },
                       {
                           "reference":  "1 Peter 4:7",
                           "text":  "The end of all things is at hand; therefore be self-controlled and sober-minded for the sake of your prayers."
                       },
                       {
                           "reference":  "2 Peter 1:5-8",
                           "text":  "For this very reason, make every effort to supplement your faith with virtue, and virtue with knowledge, 6 and knowledge with self-control, and self-control with steadfastness, and steadfastness with godliness, 7 and godliness with brotherly affection, and brotherly affection with love. 8 For if these qualities are yours and are increasing, they keep you from being ineffective or unfruitful in the knowledge of our Lord Jesus Christ."
                       }
                   ]
    },
    {
        "id":  60,
        "number":  60,
        "statement":  "Forgiving",
        "declaration":  "I am Forgiving",
        "stone":  "Fluorite",
        "image":  "Forgiven to Forgive - Fluorite .png",
        "imagePath":  "assets/gems/gem-60.png",
        "verseCount":  13,
        "verses":  [
                       {
                           "reference":  "Leviticus 19:18",
                           "text":  "“You shall not hate your brother in your heart, but you shall reason frankly with your neighbor, lest you incur sin because of him. 18 You shall not take vengeance or bear a grudge against the sons of your own people, but you shall love your neighbor as yourself: I am the Lord."
                       },
                       {
                           "reference":  "Proverbs 24:29",
                           "text":  "Do not say, “I will do to him as he has done to me; I will pay the man back for what he has done.”"
                       },
                       {
                           "reference":  "Matthew 5:23-26",
                           "text":  "So if you are offering your gift at the altar and there remember that your brother has something against you, 24 leave your gift there before the altar and go. First be reconciled to your brother, and then come and offer your gift. 25 Come to terms quickly with your accuser while you are going with him to court, lest your accuser hand you over to the judge, and the judge to the guard, and you be put in prison. 26 Truly, I say to you, you will never get out until you have paid the last penny."
                       },
                       {
                           "reference":  "Matthew 6:9-15",
                           "text":  "“Our Father in heaven, hallowed be your name.\n10 Your kingdom come, your will be done, on earth as it is in heaven.\n11 Give us this day our daily bread, 12 and forgive us our debts, as we also have forgiven our debtors.\n13 And lead us not into temptation, but deliver us from evil.\n14 For if you forgive others their trespasses, your heavenly Father will also forgive you, 15 but if you do not forgive others their trespasses, neither will your Father forgive your trespasses."
                       },
                       {
                           "reference":  "Matthew 18:21-35",
                           "text":  "Peter came up and said to him, “Lord, how often will my brother sin against me, and I forgive him? As many as seven times?” 22 Jesus said to him, “I do not say to you seven times, but seventy-seven times. 23 “Therefore the kingdom of heaven may be compared to a king who wished to settle accounts with his servants. 24 When he began to settle, one was brought to him who owed him ten thousand talents. 25 And since he could not pay, his master ordered him to be sold, with his wife and children and all that he had, and payment to be made. 26 So the servant fell on his knees, imploring him, ‘Have patience with me, and I will pay you everything.’27 And out of pity for him, the master of that servant released him and forgave him the debt. 28 But when that same servant went out, he found one of his fellow servants who owed him a hundred denarii, and seizing him, he began to choke him, saying, ‘Pay what you owe.’29 So his fellow servant fell down and pleaded with him, ‘Have patience with me, and I will pay you.’ 30 He refused and went and put him in prison until he should pay the debt. 31 When his fellow servants saw what had taken place, they were greatly distressed, and they went and reported to their master all that had taken place. 32 Then his master summoned him and said to him, ‘You wicked servant! I forgave you all that debt because you pleaded with me. 33 And should not you have had mercy on your fellow servant, as I had mercy on you?’ 34 And in anger his master delivered him to the jailers, until he should pay all his debt. 35 So also my heavenly Father will do to every one of you, if you do not forgive your brother from your heart."
                       },
                       {
                           "reference":  "Mark 11:25",
                           "text":  "And whenever you stand praying, forgive, if you have anything against anyone, so that your Father also who is in heaven may forgive you your trespasses.”"
                       },
                       {
                           "reference":  "Luke 6:27-38",
                           "text":  "“But I say to you who hear, Love your enemies, do good to those who hate you, 28 bless those who curse you, pray for those who abuse you.29 To one who strikes you on the cheek, offer the other also, and from one who takes away your cloak do not withhold your tunic either. 30 Give to everyone who begs from you, and from one who takes away your goods do not demand them back. 31 And as you wish that others would do to you, do so to them. 32 “If you love those who love you, what benefit is that to you? For even sinners love those who love them. 33 And if you do good to those who do good to you, what benefit is that to you? For even sinners do the same.34 And if you lend to those from whom you expect to receive, what credit is that to you? Even sinners lend to sinners, to get back the same amount.35 But love your enemies, and do good, and lend, expecting nothing in return, and your reward will be great, and you will be sons of the Most High, for he is kind to the ungrateful and the evil. 36 Be merciful, even as your Father is merciful. “Judge not, and you will not be judged; condemn not, and you will not be condemned; forgive, and you will be forgiven; 38 give, and it will be given to you. Good measure, pressed down, shaken together, running over, will be put into your lap. For with the measure you use it will be measured back to you.”"
                       },
                       {
                           "reference":  "Romans 12:14-21",
                           "text":  "Bless those who persecute you; bless and do not curse them. 15 Rejoice with those who rejoice, weep with those who weep. 16 Live in harmony with one another. Do not be haughty, but associate with the lowly. Never be wise in your own sight. 17 Repay no one evil for evil, but give thought to do what is honorable in the sight of all. 18 If possible, so far as it depends on you, live peaceably with all. 19 Beloved, never avenge yourselves, but leave it to the wrath of God, for it is written, “Vengeance is mine, I will repay, says the Lord.” 20 To the contrary, “if your enemy is hungry, feed him; if he is thirsty, give him something to drink; for by so doing you will heap burning coals on his head.” 21 Do not be overcome by evil, but overcome evil with good."
                       },
                       {
                           "reference":  "Ephesians 4:26-27",
                           "text":  "Be angry and do not sin; do not let the sun go down on your anger, 27 and give no opportunity to the devil."
                       },
                       {
                           "reference":  "Ephesians 4:30-32",
                           "text":  "And do not grieve the Holy Spirit of God, by whom you were sealed for the day of redemption. 31 Let all bitterness and wrath and anger and clamor and slander be put away from you, along with all malice. 32 Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you."
                       },
                       {
                           "reference":  "Colossians 3:12-13",
                           "text":  "Put on then, as God\u0027s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience, 13 bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive."
                       },
                       {
                           "reference":  "1 Peter 3:9",
                           "text":  "Do not repay evil for evil or reviling for reviling, but on the contrary, bless, for to this you were called, that you may obtain a blessing."
                       },
                       {
                           "reference":  "1 Peter 2:21-23",
                           "text":  "For to this you have been called, because Christ also suffered for you, leaving you an example, so that you might follow in his steps. 22 He committed no sin, neither was deceit found in his mouth. 23 When he was reviled, he did not revile in return; when he suffered, he did not threaten, but continued entrusting himself to him who judges justly."
                       }
                   ]
    },
    {
        "id":  61,
        "number":  61,
        "statement":  "Repentant",
        "declaration":  "I am Repentant",
        "stone":  "Agate",
        "image":  "Repentant - Agate.png",
        "imagePath":  "assets/gems/gem-61.png",
        "verseCount":  19,
        "verses":  [
                       {
                           "reference":  "2 Chronicles 7:14",
                           "text":  "If my people who are called by my name humble themselves and pray and seek my face and turn from their wicked ways, then I will hear from heaven and will forgive their sin and heal their land. 15 Now my eyes will be open and my ears attentive to the prayer that is made in this place."
                       },
                       {
                           "reference":  "2 Chronicles 30:7-9",
                           "text":  "Do not be like your fathers and your brothers, who were faithless to the Lord God of their fathers, so that he made them a desolation, as you see. 8 Do not now be stiff-necked as your fathers were, but yield yourselves to the Lord and come to his sanctuary, which he has consecrated forever, and serve the Lord your God, that his fierce anger may turn away from you. 9 For if you return to the Lord, your brothers and your children will find compassion with their captors and return to this land. For the Lord your God is gracious and merciful and will not turn away his face from you, if you return to him.”"
                       },
                       {
                           "reference":  "Psalm 32:5",
                           "text":  "I acknowledged my sin to you, and I did not cover my iniquity;\nI said, “I will confess my transgressions to the Lord,” and you forgave the iniquity of my sin."
                       },
                       {
                           "reference":  "Psalm 51:1-17",
                           "text":  "Have mercy on me, O God, according to your steadfast love;\naccording to your abundant mercy blot out my transgressions.\n2 Wash me thoroughly from my iniquity, and cleanse me from my sin!\n3 For I know my transgressions, and my sin is ever before me.\n4 Against you, you only, have I sinned and done what is evil in your sight,\nso that you may be justified in your words and blameless in your judgment.\n5 Behold, I was brought forth in iniquity, and in sin did my mother conceive me.\n6 Behold, you delight in truth in the inward being, and you teach me wisdom in the secret heart.\n7 Purge me with hyssop, and I shall be clean; wash me, and I shall be whiter than snow.\n8 Let me hear joy and gladness; let the bones that you have broken rejoice.\n9 Hide your face from my sins, and blot out all my iniquities.\n10 Create in me a clean heart, O God, and renew a right spirit within me.\n11 Cast me not away from your presence, and take not your Holy Spirit from me.\n12 Restore to me the joy of your salvation, and uphold me with a willing spirit.\n13 Then I will teach transgressors your ways, and sinners will return to you.\n14 Deliver me from bloodguiltiness, O God,\nO God of my salvation, and my tongue will sing aloud of your righteousness.\n15 O Lord, open my lips, and my mouth will declare your praise.\n16 For you will not delight in sacrifice, or I would give it; you will not be pleased with a burnt offering.\n17 The sacrifices of God are a broken spirit; a broken and contrite heart, O God, you will not despise."
                       },
                       {
                           "reference":  "Proverbs 28:13",
                           "text":  "Whoever conceals his transgressions will not prosper, but he who confesses and forsakes them will obtain mercy."
                       },
                       {
                           "reference":  "Isaiah 55:6-8",
                           "text":  "“Seek the Lord while he may be found; call upon him while he is near;\n7 let the wicked forsake his way, and the unrighteous man his thoughts;\nlet him return to the Lord, that he may have compassion on him, and to our God, for he will abundantly pardon.\n8 For my thoughts are not your thoughts, neither are your ways my ways, declares the Lord."
                       },
                       {
                           "reference":  "Lamentations 3:40",
                           "text":  "Let us test and examine our ways, and return to the Lord!"
                       },
                       {
                           "reference":  "Ezekiel 18:30-32",
                           "text":  "“Therefore I will judge you, O house of Israel, every one according to his ways, declares the Lord God. Repent and turn from all your transgressions, lest iniquity be your ruin. 31 Cast away from you all the transgressions that you have committed, and make yourselves a new heart and a new spirit! Why will you die, O house of Israel? 32 For I have no pleasure in the death of anyone, declares the Lord God; so turn, and live.”"
                       },
                       {
                           "reference":  "Ezekiel 33:10-11",
                           "text":  "“And you, son of man, say to the house of Israel, Thus have you said: ‘Surely our transgressions and our sins are upon us, and we rot away because of them. How then can we live?’ 11 Say to them, As I live, declares the Lord God, I have no pleasure in the death of the wicked, but that the wicked turn from his way and live; turn back, turn back from your evil ways, for why will you die, O house of Israel?"
                       },
                       {
                           "reference":  "Matthew 3:4-12",
                           "text":  "Now John wore a garment of camel\u0027s hair and a leather belt around his waist, and his food was locusts and wild honey. 5 Then Jerusalem and all Judea and all the region about the Jordan were going out to him, 6 and they were baptized by him in the river Jordan, confessing their sins. 7 But when he saw many of the Pharisees and Sadducees coming to his baptism, he said to them, “You brood of vipers! Who warned you to flee from the wrath to come? 8 Bear fruit in keeping with repentance. 9 And do not presume to say to yourselves, ‘We have Abraham as our father,’ for I tell you, God is able from these stones to raise up children for Abraham. 10 Even now the axe is laid to the root of the trees. Every tree therefore that does not bear good fruit is cut down and thrown into the fire. 11 “I baptize you with water for repentance, but he who is coming after me is mightier than I, whose sandals I am not worthy to carry. He will baptize you with the Holy Spirit and fire. 12 His winnowing fork is in his hand, and he will clear his threshing floor and gather his wheat into the barn, but the chaff he will burn with unquenchable fire.”"
                       },
                       {
                           "reference":  "Mark 1:14-15",
                           "text":  "Now after John was arrested, Jesus came into Galilee, proclaiming the gospel of God, 15 and saying, “The time is fulfilled, and the kingdom of God is at hand; repent and believe in the gospel.”"
                       },
                       {
                           "reference":  "Luke 15:4-7 — Parable of the Lost Sheep",
                           "text":  "“What man of you, having a hundred sheep, if he has lost one of them, does not leave the ninety-nine in the open country, and go after the one that is lost, until he finds it? 5 And when he has found it, he lays it on his shoulders, rejoicing. 6 And when he comes home, he calls together his friends and his neighbors, saying to them, ‘Rejoice with me, for I have found my sheep that was lost.’ 7 Just so, I tell you, there will be more joy in heaven over one sinner who repents than over ninety-nine righteous persons who need no repentance."
                       },
                       {
                           "reference":  "Luke 24:46-47",
                           "text":  "“Thus it is written, that the Christ should suffer and on the third day rise from the dead, 47 and that repentance for the forgiveness of sins should be proclaimed in his name to all nations, beginning from Jerusalem."
                       },
                       {
                           "reference":  "Acts 2:38-39",
                           "text":  "And Peter said to them, “Repent and be baptized every one of you in the name of Jesus Christ for the forgiveness of your sins, and you will receive the gift of the Holy Spirit. 39 For the promise is for you and for your children and for all who are far off, everyone whom the Lord our God calls to himself.”"
                       },
                       {
                           "reference":  "Acts 3:19-21",
                           "text":  "Repent therefore, and turn back, that your sins may be blotted out, 20 that times of refreshing may come from the presence of the Lord, and that he may send the Christ appointed for you, Jesus, 21 whom heaven must receive until the time for restoring all the things about which God spoke by the mouth of his holy prophets long ago."
                       },
                       {
                           "reference":  "Acts 17:29-31",
                           "text":  "Being then God\u0027s offspring, we ought not to think that the divine being is like gold or silver or stone, an image formed by the art and imagination of man. 30 The times of ignorance God overlooked, but now he commands all people everywhere to repent, 31 because he has fixed a day on which he will judge the world in righteousness by a man whom he has appointed; and of this he has given assurance to all by raising him from the dead.”"
                       },
                       {
                           "reference":  "Romans 2:4",
                           "text":  "Or do you presume on the riches of his kindness and forbearance and patience, not knowing that God\u0027s kindness is meant to lead you to repentance?"
                       },
                       {
                           "reference":  "2 Corinthians 7:9-10",
                           "text":  "As it is, I rejoice, not because you were grieved, but because you were grieved into repenting. For you felt a godly grief, so that you suffered no loss through us. 10 For godly grief produces a repentance that leads to salvation without regret, whereas worldly grief produces death."
                       },
                       {
                           "reference":  "1 John 1:8-10",
                           "text":  "If we say we have no sin, we deceive ourselves, and the truth is not in us. 9 If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness. 10 If we say we have not sinned, we make him a liar, and his word is not in us."
                       }
                   ]
    },
    {
        "id":  62,
        "number":  62,
        "statement":  "Obeying, Submitting",
        "declaration":  "I am Obeying / Submitting",
        "stone":  "Gold Earrings",
        "image":  "Obeying _ Submitted - Gold Earring.png",
        "imagePath":  "assets/gems/gem-62.png",
        "verseCount":  27,
        "verses":  [
                       {
                           "reference":  "Exodus 19:3-6",
                           "text":  "while Moses went up to God. The Lord called to him out of the mountain, saying, “Thus you shall say to the house of Jacob, and tell the people of Israel: 4 ‘You yourselves have seen what I did to the Egyptians, and how I bore you on eagles\u0027 wings and brought you to myself. 5 Now therefore, if you will indeed obey my voice and keep my covenant, you shall be my treasured possession among all peoples, for all the earth is mine; 6 and you shall be to me a kingdom of priests and a holy nation.’"
                       },
                       {
                           "reference":  "Deuteronomy 11:1",
                           "text":  "“You shall therefore love the Lord your God and keep his charge, his statutes, his rules, and his commandments always."
                       },
                       {
                           "reference":  "1 Samuel 15:22-24",
                           "text":  "“Has the Lord as great delight in burnt offerings and sacrifices,\nas in obeying the voice of the Lord?\nBehold, to obey is better than sacrifice,\nand to listen than the fat of rams.\n23 For rebellion is as the sin of divination,\nand presumption is as iniquity and idolatry.\nBecause you have rejected the word of the Lord,\nhe has also rejected you from being king.”\n24 Saul said to Samuel, “I have sinned, for I have transgressed the commandment of the Lord and your words, because I feared the people and obeyed their voice."
                       },
                       {
                           "reference":  "1 Kings 2:1-4",
                           "text":  "When David\u0027s time to die drew near, he commanded Solomon his son, saying, 2 “I am about to go the way of all the earth. Be strong, and show yourself a man, 3 and keep the charge of the Lord your God, walking in his ways and keeping his statutes, his commandments, his rules, and his testimonies, as it is written in the Law of Moses, that you may prosper in all that you do and wherever you turn, 4 that the Lord may establish his word that he spoke concerning me, saying, ‘If your sons pay close attention to their way, to walk before me in faithfulness with all their heart and with all their soul, you shall not lack a man on the throne of Israel.’"
                       },
                       {
                           "reference":  "Proverbs 3:1-2",
                           "text":  "My son, do not forget my teaching, but let your heart keep my commandments,\n2 for length of days and years of life and peace they will add to you."
                       },
                       {
                           "reference":  "Ecclesiastes 12:13-14",
                           "text":  "The end of the matter; all has been heard. Fear God and keep his commandments, for this is the whole duty of man. 14 For God will bring every deed into judgment, with every secret thing, whether good or evil."
                       },
                       {
                           "reference":  "Isaiah 1:18-20",
                           "text":  "“Come now, let us reason together, says the Lord:\nthough your sins are like scarlet, they shall be as white as snow;\nthough they are red like crimson, they shall become like wool.\n19 If you are willing and obedient, you shall eat the good of the land;\n20 but if you refuse and rebel, you shall be eaten by the sword; for the mouth of the Lord has spoken.”"
                       },
                       {
                           "reference":  "Matthew 7:21",
                           "text":  "“Not everyone who says to me, ‘Lord, Lord,’ will enter the kingdom of heaven, but the one who does the will of my Father who is in heaven."
                       },
                       {
                           "reference":  "Matthew 19:16-22 — The Rich Young Man",
                           "text":  "And behold, a man came up to him, saying, “Teacher, what good deed must I do to have eternal life?” 17 And he said to him, “Why do you ask me about what is good? There is only one who is good. If you would enter life, keep the commandments.” 18 He said to him, “Which ones?” And Jesus said, “You shall not murder, You shall not commit adultery, You shall not steal, You shall not bear false witness, 19 Honor your father and mother, and, You shall love your neighbor as yourself.” 20 The young man said to him, “All these I have kept. What do I still lack?” 21 Jesus said to him, “If you would be perfect, go, sell what you possess and give to the poor, and you will have treasure in heaven; and come, follow me.” 22 When the young man heard this he went away sorrowful, for he had great possessions. 23 And Jesus said to his disciples, “Truly, I say to you, only with difficulty will a rich person enter the kingdom of heaven. 24 Again I tell you, it is easier for a camel to go through the eye of a needle than for a rich person to enter the kingdom of God.” 25 When the disciples heard this, they were greatly astonished, saying, “Who then can be saved?” 26 But Jesus looked at them and said, “With man this is impossible, but with God all things are possible.”27 Then Peter said in reply, “See, we have left everything and followed you. What then will we have?” 28 Jesus said to them, “Truly, I say to you, in the new world, when the Son of Man will sit on his glorious throne, you who have followed me will also sit on twelve thrones, judging the twelve tribes of Israel. 29 And everyone who has left houses or brothers or sisters or father or mother or children or lands, for my name\u0027s sake, will receive a hundredfoldand will inherit eternal life. 30 But many who are first will be last, and the last first."
                       },
                       {
                           "reference":  "Luke 6:46-49 — Build your house on the Rock",
                           "text":  "“Why do you call me ‘Lord, Lord,’ and not do what I tell you?47 Everyone who comes to me and hears my words and does them, I will show you what he is like: 48 he is like a man building a house, who dug deep and laid the foundation on the rock. And when a flood arose, the stream broke against that house and could not shake it, because it had been well built. 49 But the one who hears and does not do them is like a man who built a house on the ground without a foundation. When the stream broke against it, immediately it fell, and the ruin of that house was great.”"
                       },
                       {
                           "reference":  "Luke 10:25-27",
                           "text":  "And behold, a lawyer stood up to put him to the test, saying, “Teacher, what shall I do to inherit eternal life?” 26 He said to him, “What is written in the Law? How do you read it?” 27 And he answered, “You shall love the Lord your God with all your heart and with all your soul and with all your strength and with all your mind, and your neighbor as yourself.” 28 And he said to him, “You have answered correctly; do this, and you will live.”"
                       },
                       {
                           "reference":  "Luke 11:28",
                           "text":  "But he said, “Blessed rather are those who hear the word of God and keep it!”"
                       },
                       {
                           "reference":  "John 14:15-24",
                           "text":  "“If you love me, you will keep my commandments. 16 And I will ask the Father, and he will give you another Helper, to be with you forever, 17 even the Spirit of truth, whom the world cannot receive, because it neither sees him nor knows him. You know him, for he dwells with you and will be in you. 18 “I will not leave you as orphans; I will come to you. 19 Yet a little while and the world will see me no more, but you will see me. Because I live, you also will live. 20 In that day you will know that I am in my Father, and you in me, and I in you. 21 Whoever has my commandments and keeps them, he it is who loves me. And he who loves me will be loved by my Father, and I will love him and manifest myself to him.” 22 Judas (not Iscariot) said to him, “Lord, how is it that you will manifest yourself to us, and not to the world?” 23 Jesus answered him, “If anyone loves me, he will keep my word, and my Father will love him, and we will come to him and make our home with him. 24 Whoever does not love me does not keep my words. And the word that you hear is not mine but the Father\u0027s who sent me."
                       },
                       {
                           "reference":  "John 15:9-17",
                           "text":  "As the Father has loved me, so have I loved you. Abide in my love. 10 If you keep my commandments, you will abide in my love, just as I have kept my Father\u0027s commandments and abide in his love. 11 These things I have spoken to you, that my joy may be in you, and that your joy may be full. 12 “This is my commandment, that you love one another as I have loved you. 13 Greater love has no one than this, that someone lay down his life for his friends. 14 You are my friends if you do what I command you. 15 No longer do I call you servants, for the servant does not know what his master is doing; but I have called you friends, for all that I have heard from my Father I have made known to you. 16 You did not choose me, but I chose you and appointed you that you should go and bear fruit and that your fruit should abide, so that whatever you ask the Father in my name, he may give it to you. 17 These things I command you, so that you will love one another."
                       },
                       {
                           "reference":  "Acts 5:28-32",
                           "text":  "“We strictly charged you not to teach in this name, yet here you have filled Jerusalem with your teaching, and you intend to bring this man\u0027s blood upon us.” 29 But Peter and the apostles answered, “We must obey God rather than men. 30 The God of our fathers raised Jesus, whom you killed by hanging him on a tree. 31 God exalted him at his right hand as Leader and Savior, to give repentance to Israel and forgiveness of sins. 32 And we are witnesses to these things, and so is the Holy Spirit, whom God has given to those who obey him.”"
                       },
                       {
                           "reference":  "Romans 2:6-10",
                           "text":  "He will render to each one according to his works: 7 to those who by patience in well-doing seek for glory and honor and immortality, he will give eternal life; 8 but for those who are self-seeking and do not obey the truth, but obey unrighteousness, there will be wrath and fury. 9 There will be tribulation and distress for every human being who does evil, the Jew first and also the Greek, 10 but glory and honor and peace for everyone who does good, the Jew first and also the Greek. 11 For God shows no partiality."
                       },
                       {
                           "reference":  "Philippians 2:4-8",
                           "text":  "Let each of you look not only to his own interests, but also to the interests of others. 5 Have this mind among yourselves, which is yours in Christ Jesus, 6 who, though he was in the form of God, did not count equality with God a thing to be grasped, 7 but emptied himself, by taking the form of a servant, being born in the likeness of men. 8 And being found in human form, he humbled himself by becoming obedient to the point of death, even death on a cross."
                       },
                       {
                           "reference":  "2 Thessalonians 1:5-12",
                           "text":  "This is evidence of the righteous judgment of God, that you may be considered worthy of the kingdom of God, for which you are also suffering— 6 since indeed God considers it just to repay with affliction those who afflict you, 7 and to grant relief to you who are afflicted as well as to us, when the Lord Jesus is revealed from heaven with his mighty angels 8 in flaming fire, inflicting vengeance on those who do not know God and on those who do not obey the gospel of our Lord Jesus. 9 They will suffer the punishment of eternal destruction, away from the presence of the Lord and from the glory of his might, 10 when he comes on that day to be glorified in his saints, and to be marveled at among all who have believed, because our testimony to you was believed. 11 To this end we always pray for you, that our God may make you worthy of his calling and may fulfill every resolve for good and every work of faith by his power, 12 so that the name of our Lord Jesus may be glorified in you, and you in him, according to the grace of our God and the Lord Jesus Christ."
                       },
                       {
                           "reference":  "Hebrews 5:7-10",
                           "text":  "In the days of his flesh, Jesus offered up prayers and supplications, with loud cries and tears, to him who was able to save him from death, and he was heard because of his reverence.8 Although he was a son, he learned obedience through what he suffered. 9 And being made perfect, he became the source of eternal salvation to all who obey him, 10 being designated by God a high priest after the order of Melchizedek."
                       },
                       {
                           "reference":  "Hebrews 13:17",
                           "text":  "Obey your leaders and submit to them, for they are keeping watch over your souls, as those who will have to give an account. Let them do this with joy and not with groaning, for that would be of no advantage to you."
                       },
                       {
                           "reference":  "James 1:22-25",
                           "text":  "But be doers of the word, and not hearers only, deceiving yourselves. 23 For if anyone is a hearer of the word and not a doer, he is like a man who looks intently at his natural face in a mirror.24 For he looks at himself and goes away and at once forgets what he was like. 25 But the one who looks into the perfect law, the law of liberty, and perseveres, being no hearer who forgets but a doer who acts, he will be blessed in his doing."
                       },
                       {
                           "reference":  "James 4:7",
                           "text":  "Submit yourselves therefore to God. Resist the devil, and he will flee from you."
                       },
                       {
                           "reference":  "1 John 2:3-6",
                           "text":  "And by this we know that we have come to know him, if we keep his commandments. 4 Whoever says “I know him” but does not keep his commandments is a liar, and the truth is not in him, 5 but whoever keeps his word, in him truly the love of God is perfected. By this we may know that we are in him: 6 whoever says he abides in him ought to walk in the same way in which he walked."
                       },
                       {
                           "reference":  "1 John 3:19-24",
                           "text":  "By this we shall know that we are of the truth and reassure our heart before him; 20 for whenever our heart condemns us, God is greater than our heart, and he knows everything. 21 Beloved, if our heart does not condemn us, we have confidence before God;22 and whatever we ask we receive from him, because we keep his commandments and do what pleases him. 23 And this is his commandment, that we believe in the name of his Son Jesus Christ and love one another, just as he has commanded us. 24 Whoever keeps his commandments abides in God, and God in him. And by this we know that he abides in us, by the Spirit whom he has given us."
                       },
                       {
                           "reference":  "1 John 5:2-5",
                           "text":  "By this we know that we love the children of God, when we love God and obey his commandments. 3 For this is the love of God, that we keep his commandments. And his commandments are not burdensome. 4 For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world—our faith. 5 Who is it that overcomes the world except the one who believes that Jesus is the Son of God?"
                       },
                       {
                           "reference":  "2 John 4:6",
                           "text":  "I rejoiced greatly to find some of your children walking in the truth, just as we were commanded by the Father. 5 And now I ask you, dear lady—not as though I were writing you a new commandment, but the one we have had from the beginning—that we love one another. 6 And this is love, that we walk according to his commandments; this is the commandment, just as you have heard from the beginning, so that you should walk in it."
                       },
                       {
                           "reference":  "2 John 1:9",
                           "text":  "Everyone who goes on ahead and does not abide in the teaching of Christ, does not have God. Whoever abides in the teaching has both the Father and the Son."
                       }
                   ]
    },
    {
        "id":  63,
        "number":  63,
        "statement":  "Abiding",
        "declaration":  "I am Abiding",
        "stone":  "Alexandrite",
        "image":  "Abiding - Alexandrite .png",
        "imagePath":  "assets/gems/gem-63.png",
        "verseCount":  16,
        "verses":  [
                       {
                           "reference":  "1 Chronicles 16:11",
                           "text":  "Seek the Lord and his strength; seek his presence continually!"
                       },
                       {
                           "reference":  "John 6:52-58",
                           "text":  "The Jews then disputed among themselves, saying, “How can this man give us his flesh to eat?” 53 So Jesus said to them, “Truly, truly, I say to you, unless you eat the flesh of the Son of Man and drink his blood, you have no life in you. 54 Whoever feeds on my flesh and drinks my blood has eternal life, and I will raise him up on the last day. 55 For my flesh is true food, and my blood is true drink. 56 Whoever feeds on my flesh and drinks my blood abides in me, and I in him. 57 As the living Father sent me, and I live because of the Father, so whoever feeds on me, he also will live because of me. 58 This is the bread that came down from heaven, not like the bread the fathers ate, and died. Whoever feeds on this bread will live forever.”"
                       },
                       {
                           "reference":  "John 8:31-32",
                           "text":  "So Jesus said to the Jews who had believed him, “If you abide in my word, you are truly my disciples, 32 and you will know the truth, and the truth will set you free.”"
                       },
                       {
                           "reference":  "John 14:23",
                           "text":  "Jesus answered him, “If anyone loves me, he will keep my word, and my Father will love him, and we will come to him and make our home with him."
                       },
                       {
                           "reference":  "John 15:1-12",
                           "text":  "“I am the true vine, and my Father is the vinedresser. 2 Every branch in me that does not bear fruit he takes away, and every branch that does bear fruit he prunes, that it may bear more fruit. 3 Already you are clean because of the word that I have spoken to you. 4 Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me. 5 I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing. 6 If anyone does not abide in me, he is thrown away like a branch and withers; and the branches are gathered, thrown into the fire, and burned. 7 If you abide in me, and my words abide in you, ask whatever you wish, and it will be done for you. 8 By this my Father is glorified, that you bear much fruit and so prove to be my disciples. 9 As the Father has loved me, so have I loved you. Abide in my love. 10 If you keep my commandments, you will abide in my love, just as I have kept my Father\u0027s commandments and abide in his love. 11 These things I have spoken to you, that my joy may be in you, and that your joy may be full. 12 “This is my commandment, that you love one another as I have loved you. 13 Greater love has no one than this, that someone lay down his life for his friends. 14 You are my friends if you do what I command you. 15 No longer do I call you servants, for the servant does not know what his master is doing; but I have called you friends, for all that I have heard from my Father I have made known to you. 16 You did not choose me, but I chose you and appointed you that you should go and bear fruit and that your fruit should abide, so that whatever you ask the Father in my name, he may give it to you. 17 These things I command you, so that you will love one another."
                       },
                       {
                           "reference":  "Colossians 2:6",
                           "text":  "Therefore, as you received Christ Jesus the Lord, so walk in him, 7 rooted and built up in him and established in the faith, just as you were taught, abounding in thanksgiving."
                       },
                       {
                           "reference":  "Hebrews 3:6-15",
                           "text":  "But Christ is faithful over God\u0027s house as a son. And we are his house, if indeed we hold fast our confidence and our boasting in our hope. 7 Therefore, as the Holy Spirit says,\n“Today, if you hear his voice, 8 do not harden your hearts as in the rebellion, on the day of testing in the wilderness, 9 where your fathers put me to the test and saw my works for forty years. 10 Therefore I was provoked with that generation, and said, ‘They always go astray in their heart; they have not known my ways.’ 11 As I swore in my wrath, They shall not enter my rest.’”\n12 Take care, brothers, lest there be in any of you an evil, unbelieving heart, leading you to fall away from the living God. 13 But exhort one another every day, as long as it is called “today,” that none of you may be hardened by the deceitfulness of sin. 14 For we have come to share in Christ, if indeed we hold our original confidence firm to the end. 15 As it is said,\n“Today, if you hear his voice, do not harden your hearts as in the rebellion.”"
                       },
                       {
                           "reference":  "1 John 2:1-6",
                           "text":  "My little children, I am writing these things to you so that you may not sin. But if anyone does sin, we have an advocate with the Father, Jesus Christ the righteous. 2 He is the propitiation for our sins, and not for ours only but also for the sins of the whole world. 3 And by this we know that we have come to know him, if we keep his commandments. 4 Whoever says “I know him” but does not keep his commandments is a liar, and the truth is not in him, 5 but whoever keeps his word, in him truly the love of God is perfected. By this we may know that we are in him: 6 whoever says he abides in him ought to walk in the same way in which he walked."
                       },
                       {
                           "reference":  "1 John 2:15-17",
                           "text":  "Do not love the world or the things in the world. If anyone loves the world, the love of the Father is not in him. 16 For all that is in the world—the desires of the flesh and the desires of the eyes and pride of life —is not from the Father but is from the world. 17 And the world is passing away along with its desires, but whoever does the will of God abides forever."
                       },
                       {
                           "reference":  "1 John 2:24-28",
                           "text":  "Let what you heard from the beginning abide in you. If what you heard from the beginning abides in you, then you too will abide in the Son and in the Father. 25 And this is the promise that he made to us—eternal life. 26 I write these things to you about those who are trying to deceive you. 27 But the anointing that you received from him abides in you, and you have no need that anyone should teach you. But as his anointing teaches you about everything, and is true, and is no lie—just as it has taught you, abide in him."
                       },
                       {
                           "reference":  "1 John 3:4-6",
                           "text":  "Everyone who makes a practice of sinning also practices lawlessness; sin is lawlessness.5 You know that he appeared in order to take away sins, and in him there is no sin. 6 No one who abides in him keeps on sinning; no one who keeps on sinning has either seen him or known him."
                       },
                       {
                           "reference":  "1 John 3:9",
                           "text":  "No one born of God makes a practice of sinning, for God\u0027s seed abides in him; and he cannot keep on sinning, because he has been born of God."
                       },
                       {
                           "reference":  "1 John 3:18-24",
                           "text":  "Little children, let us not love in word or talk but in deed and in truth. 19 By this we shall know that we are of the truth and reassure our heart before him; 20 for whenever our heart condemns us, God is greater than our heart, and he knows everything.21 Beloved, if our heart does not condemn us, we have confidence before God; 22 and whatever we ask we receive from him, because we keep his commandments and do what pleases him.23 And this is his commandment, that we believe in the name of his Son Jesus Christ and love one another, just as he has commanded us. 24 Whoever keeps his commandments abides in God, and God in him. And by this we know that he abides in us, by the Spirit whom he has given us."
                       },
                       {
                           "reference":  "1 John 4:13-16",
                           "text":  "By this we know that we abide in him and he in us, because he has given us of his Spirit.14 And we have seen and testify that the Father has sent his Son to be the Savior of the world.15 Whoever confesses that Jesus is the Son of God, God abides in him, and he in God. 16 So we have come to know and to believe the love that God has for us. God is love, and whoever abides in love abides in God, and God abides in him."
                       },
                       {
                           "reference":  "2 John 1:9",
                           "text":  "Everyone who goes on ahead and does not abide in the teaching of Christ, does not have God. Whoever abides in the teaching has both the Father and the Son."
                       },
                       {
                           "reference":  "Revelation 3:20-21",
                           "text":  "Behold, I stand at the door and knock. If anyone hears my voice and opens the door, I will come in to him and eat with him, and he with me. 21 The one who conquers, I will grant him to sit with me on my throne, as I also conquered and sat down with my Father on his throne."
                       }
                   ]
    },
    {
        "id":  64,
        "number":  64,
        "statement":  "Thirsty, Yearning for God",
        "declaration":  "I am Thirsty and Yearning for God",
        "stone":  "Blue Spinel",
        "image":  "Yearning for God - Blue Spinel .jpg",
        "imagePath":  "assets/gems/gem-64.jpg",
        "verseCount":  15,
        "verses":  [
                       {
                           "reference":  "Psalm 17:15",
                           "text":  "As for me, I shall behold your face in righteousness; when I awake, I shall be satisfied with your likeness."
                       },
                       {
                           "reference":  "Psalm 42:1-2",
                           "text":  "As a deer pants for flowing streams, so pants my soul for you, O God.\n2 My soul thirsts for God, for the living God. When shall I come and appear before God?"
                       },
                       {
                           "reference":  "Psalm 63:1-8",
                           "text":  "O God, you are my God; earnestly I seek you; my soul thirsts for you; my flesh faints for you, as in a dry and weary land where there is no water.\n2 So I have looked upon you in the sanctuary, beholding your power and glory.\n3 Because your steadfast love is better than life, my lips will praise you.\n4 So I will bless you as long as I live; in your name I will lift up my hands.\n5 My soul will be satisfied as with fat and rich food, and my mouth will praise you with joyful lips,\n6 when I remember you upon my bed, and meditate on you in the watches of the night;\n7 for you have been my help, and in the shadow of your wings I will sing for joy.\n8 My soul clings to you; your right hand upholds me."
                       },
                       {
                           "reference":  "Psalm 65:4",
                           "text":  "Blessed is the one you choose and bring near, to dwell in your courts!\nWe shall be satisfied with the goodness of your house, the holiness of your temple!"
                       },
                       {
                           "reference":  "Psalm 73:21-28",
                           "text":  "When my soul was embittered, when I was pricked in heart,\n22 I was brutish and ignorant; I was like a beast toward you.\n23 Nevertheless, I am continually with you; you hold my right hand.\n24 You guide me with your counsel, and afterward you will receive me to glory.\n25 Whom have I in heaven but you? And there is nothing on earth that I desire besides you.\n26 My flesh and my heart may fail, but God is the strength of my heart and my portion forever.\n27 For behold, those who are far from you shall perish; you put an end to everyone who is unfaithful to you.\n28 But for me it is good to be near God; I have made the Lord God my refuge, that I may tell of all your works."
                       },
                       {
                           "reference":  "Psalm 84:1-2,10",
                           "text":  "How lovely is your dwelling place, O Lord of hosts!\n2 My soul longs, yes, faints for the courts of the Lord; my heart and flesh sing for joy to the living God.\n10 For a day in your courts is better than a thousand elsewhere.\nI would rather be a doorkeeper in the house of my God than dwell in the tents of wickedness."
                       },
                       {
                           "reference":  "Psalm 107:9",
                           "text":  "For he satisfies the longing soul, and the hungry soul he fills with good things."
                       },
                       {
                           "reference":  "Psalm 119:81-82",
                           "text":  "My soul longs for your salvation; I hope in your word.\n82 My eyes long for your promise; I ask, “When will you comfort me?”"
                       },
                       {
                           "reference":  "Psalm 143:5-6",
                           "text":  "I remember the days of old; I meditate on all that you have done; I ponder the work of your hands.\n6 I stretch out my hands to you; my soul thirsts for you like a parched land."
                       },
                       {
                           "reference":  "Isaiah 26:9",
                           "text":  "My soul yearns for you in the night; my spirit within me earnestly seeks you.\nFor when your judgments are in the earth, the inhabitants of the world learn righteousness."
                       },
                       {
                           "reference":  "Isaiah 55:1-3",
                           "text":  "“Come, everyone who thirsts, come to the waters; and he who has no money,\ncome, buy and eat!\nCome, buy wine and milk without money and without price.\n2 Why do you spend your money for that which is not bread, and your labor for that which does not satisfy?\nListen diligently to me, and eat what is good, and delight yourselves in rich food.\n3 Incline your ear, and come to me; hear, that your soul may live;\nand I will make with you an everlasting covenant, my steadfast, sure love for David."
                       },
                       {
                           "reference":  "Isaiah 58:11",
                           "text":  "And the Lord will guide you continually and satisfy your desire in scorched places\nand make your bones strong;\nand you shall be like a watered garden, like a spring of water, whose waters do not fail."
                       },
                       {
                           "reference":  "Matthew 5:6",
                           "text":  "“Blessed are those who hunger and thirst for righteousness, for they shall be satisfied."
                       },
                       {
                           "reference":  "John 6:35-40",
                           "text":  "Jesus said to them, “I am the bread of life; whoever comes to me shall not hunger, and whoever believes in me shall never thirst. 36 But I said to you that you have seen me and yet do not believe. 37 All that the Father gives me will come to me, and whoever comes to me I will never cast out. 38 For I have come down from heaven, not to do my own will but the will of him who sent me. 39 And this is the will of him who sent me, that I should lose nothing of all that he has given me, but raise it up on the last day. 40 For this is the will of my Father, that everyone who looks on the Son and believes in him should have eternal life, and I will raise him up on the last day.”"
                       },
                       {
                           "reference":  "Revelation 22:17",
                           "text":  "The Spirit and the Bride say, “Come.” And let the one who hears say, “Come.” And let the one who is thirsty come; let the one who desires take the water of life without price."
                       }
                   ]
    },
    {
        "id":  65,
        "number":  65,
        "statement":  "Prayerful",
        "declaration":  "I am Prayerful",
        "stone":  "Iolite",
        "image":  "Prayerful - Iolite .png",
        "imagePath":  "assets/gems/gem-65.png",
        "verseCount":  20,
        "verses":  [
                       {
                           "reference":  "Psalm 17:6",
                           "text":  "I call upon you, for you will answer me, O God; incline your ear to me; hear my words."
                       },
                       {
                           "reference":  "Psalm 102:17",
                           "text":  "he regards the prayer of the destitute and does not despise their prayer."
                       },
                       {
                           "reference":  "Psalm 141:1-2",
                           "text":  "O Lord, I call upon you; hasten to me! Give ear to my voice when I call to you!\n2 Let my prayer be counted as incense before you, and the lifting up of my hands as the evening sacrifice!"
                       },
                       {
                           "reference":  "Psalm 145:18-19",
                           "text":  "The Lord is near to all who call on him, to all who call on him in truth.\n19 He fulfills the desire of those who fear him; he also hears their cry and saves them."
                       },
                       {
                           "reference":  "Proverbs 15:29",
                           "text":  "The Lord is far from the wicked, but he hears the prayer of the righteous."
                       },
                       {
                           "reference":  "Jeremiah 33:3",
                           "text":  "Call to me and I will answer you, and will tell you great and hidden things that you have not known."
                       },
                       {
                           "reference":  "Ephesians 6:17-18",
                           "text":  "and take the helmet of salvation, and the sword of the Spirit, which is the word of God,18 praying at all times in the Spirit, with all prayer and supplication. To that end, keep alert with all perseverance, making supplication for all the saints."
                       },
                       {
                           "reference":  "Matthew 5:43-44",
                           "text":  "“You have heard that it was said, ‘You shall love your neighbor and hate your enemy.’ 44 But I say to you, Love your enemies and pray for those who persecute you."
                       },
                       {
                           "reference":  "Matthew 6:5-13",
                           "text":  "“And when you pray, you must not be like the hypocrites. For they love to stand and pray in the synagogues and at the street corners, that they may be seen by others. Truly, I say to you, they have received their reward. 6 But when you pray, go into your room and shut the door and pray to your Father who is in secret. And your Father who sees in secret will reward you. 7 “And when you pray, do not heap up empty phrases as the Gentiles do, for they think that they will be heard for their many words. 8 Do not be like them, for your Father knows what you need before you ask him. 9 Pray then like this:\n“Our Father in heaven,\nhallowed be your name.\n10 Your kingdom come,\nyour will be done,\non earth as it is in heaven.\n11 Give us this day our daily bread,\n12 and forgive us our debts,\nas we also have forgiven our debtors.\n13 And lead us not into temptation,\nbut deliver us from evil."
                       },
                       {
                           "reference":  "Matthew 7:7-11",
                           "text":  "“Ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you. 8 For everyone who asks receives, and the one who seeks finds, and to the one who knocks it will be opened. 9 Or which one of you, if his son asks him for bread, will give him a stone? 10 Or if he asks for a fish, will give him a serpent? 11 If you then, who are evil, know how to give good gifts to your children, how much more will your Father who is in heaven give good things to those who ask him!"
                       },
                       {
                           "reference":  "Mark 11:22-25",
                           "text":  "And Jesus answered them, “Have faith in God. 23 Truly, I say to you, whoever says to this mountain, ‘Be taken up and thrown into the sea,’ and does not doubt in his heart, but believes that what he says will come to pass, it will be done for him. 24 Therefore I tell you, whatever you ask in prayer, believe that you have received it, and it will be yours. 25 And whenever you stand praying, forgive, if you have anything against anyone, so that your Father also who is in heaven may forgive you your trespasses.”"
                       },
                       {
                           "reference":  "Luke 18:1-8",
                           "text":  "And he told them a parable to the effect that they ought always to pray and not lose heart. 2 He said, “In a certain city there was a judge who neither feared God nor respected man. 3 And there was a widow in that city who kept coming to him and saying, ‘Give me justice against my adversary.’ 4 For a while he refused, but afterward he said to himself, ‘Though I neither fear God nor respect man, 5 yet because this widow keeps bothering me, I will give her justice, so that she will not beat me down by her continual coming.’” 6 And the Lord said, “Hear what the unrighteous judge says. 7 And will not God give justice to his elect, who cry to him day and night? Will he delay long over them? 8 I tell you, he will give justice to them speedily. Nevertheless, when the Son of Man comes, will he find faith on earth?”"
                       },
                       {
                           "reference":  "Romans 8:26",
                           "text":  "Likewise the Spirit helps us in our weakness. For we do not know what to pray for as we ought, but the Spirit himself intercedes for us with groanings too deep for words. 27 And he who searches hearts knows what is the mind of the Spirit, because the Spirit intercedes for the saints according to the will of God."
                       },
                       {
                           "reference":  "Romans 12:12",
                           "text":  "Rejoice in hope, be patient in tribulation, be constant in prayer."
                       },
                       {
                           "reference":  "Philippians 4:6-7",
                           "text":  "do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. 7 And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus."
                       },
                       {
                           "reference":  "Colossians 4:2-4",
                           "text":  "Continue steadfastly in prayer, being watchful in it with thanksgiving. 3 At the same time, pray also for us, that God may open to us a door for the word, to declare the mystery of Christ, on account of which I am in prison— 4 that I may make it clear, which is how I ought to speak."
                       },
                       {
                           "reference":  "1 Thessalonians 5:16-18",
                           "text":  "Rejoice always, 17 pray without ceasing, 18 give thanks in all circumstances; for this is the will of God in Christ Jesus for you."
                       },
                       {
                           "reference":  "1 Timothy 2:8",
                           "text":  "I desire then that in every place the men should pray, lifting holy hands without anger or quarreling;"
                       },
                       {
                           "reference":  "James 5:13-16",
                           "text":  "Is anyone among you suffering? Let him pray. Is anyone cheerful? Let him sing praise. 14 Is anyone among you sick? Let him call for the elders of the church, and let them pray over him, anointing him with oil in the name of the Lord. 15 And the prayer of faith will save the one who is sick, and the Lord will raise him up. And if he has committed sins, he will be forgiven. 16 Therefore, confess your sins to one another and pray for one another, that you may be healed. The prayer of a righteous person has great power as it is working. 17 Elijah was a man with a nature like ours, and he prayed fervently that it might not rain, and for three years and six months it did not rain on the earth. 18 Then he prayed again, and heaven gave rain, and the earth bore its fruit."
                       },
                       {
                           "reference":  "1 Peter 4:7",
                           "text":  "The end of all things is at hand; therefore be self-controlled and sober-minded for the sake of your prayers."
                       }
                   ]
    },
    {
        "id":  66,
        "number":  66,
        "statement":  "Discerning",
        "declaration":  "I am Discerning",
        "stone":  "Demantoid Garnet",
        "image":  "Discerning - Demantoid Garnet.png",
        "imagePath":  "assets/gems/gem-66.png",
        "verseCount":  13,
        "verses":  [
                       {
                           "reference":  "Psalm 119:66",
                           "text":  "Teach me good judgment and knowledge, for I believe in your commandments."
                       },
                       {
                           "reference":  "Psalm 119:125",
                           "text":  "I am your servant; give me understanding, that I may know your testimonies!"
                       },
                       {
                           "reference":  "Matthew 10:16",
                           "text":  "“Behold, I am sending you out as sheep in the midst of wolves, so be wise as serpents and innocent as doves."
                       },
                       {
                           "reference":  "Romans 12:1-2",
                           "text":  "I appeal to you therefore, brothers, by the mercies of God, to present your bodies as a living sacrifice, holy and acceptable to God, which is your spiritual worship. 2 Do not be conformed to this world, but be transformed by the renewal of your mind, that by testing you may discern what is the will of God, what is good and acceptable and perfect."
                       },
                       {
                           "reference":  "1 Corinthians 2:9-16",
                           "text":  "But, as it is written,\n“What no eye has seen, nor ear heard,\nnor the heart of man imagined,\nwhat God has prepared for those who love him”—\n10 these things God has revealed to us through the Spirit. For the Spirit searches everything, even the depths of God. 11 For who knows a person\u0027s thoughts except the spirit of that person, which is in him? So also no one comprehends the thoughts of God except the Spirit of God. 12 Now we have received not the spirit of the world, but the Spirit who is from God, that we might understand the things freely given us by God. 13 And we impart this in words not taught by human wisdom but taught by the Spirit, interpreting spiritual truths to those who are spiritual. 14 The natural person does not accept the things of the Spirit of God, for they are folly to him, and he is not able to understand them because they are spiritually discerned. 15 The spiritual person judges all things but is himself to be judged by no one. 16 “For who has understood the mind of the Lord so as to instruct him?” But we have the mind of Christ."
                       },
                       {
                           "reference":  "Philippians 1:9-11",
                           "text":  "And it is my prayer that your love may abound more and more, with knowledge and all discernment, 10 so that you may approve what is excellent, and so be pure and blameless for the day of Christ, 11 filled with the fruit of righteousness that comes through Jesus Christ, to the glory and praise of God."
                       },
                       {
                           "reference":  "Colossians 2:8",
                           "text":  "See to it that no one takes you captive by philosophy and empty deceit, according to human tradition, according to the elemental spirits of the world, and not according to Christ."
                       },
                       {
                           "reference":  "1 Thessalonians 5:19-21",
                           "text":  "Do not quench the Spirit. 20 Do not despise prophecies, 21 but test everything; hold fast what is good. 22 Abstain from every form of evil."
                       },
                       {
                           "reference":  "2 Timothy 3:15-17",
                           "text":  "But as for you, continue in what you have learned and have firmly believed, knowing from whom you learned it 15 and how from childhood you have been acquainted with the sacred writings, which are able to make you wise for salvation through faith in Christ Jesus. 16 All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness, 17 that the man of God may be complete, equipped for every good work."
                       },
                       {
                           "reference":  "Hebrews 4:12",
                           "text":  "For the word of God is living and active, sharper than any two-edged sword, piercing to the division of soul and of spirit, of joints and of marrow, and discerning the thoughts and intentions of the heart."
                       },
                       {
                           "reference":  "Hebrews 5:14",
                           "text":  "But solid food is for the mature, for those who have their powers of discernment trained by constant practice to distinguish good from evil."
                       },
                       {
                           "reference":  "James 1:5-6",
                           "text":  "If any of you lacks wisdom, let him ask God, who gives generously to all without reproach, and it will be given him. 6 But let him ask in faith, with no doubting, for the one who doubts is like a wave of the sea that is driven and tossed by the wind."
                       },
                       {
                           "reference":  "1 John 4:1-2",
                           "text":  "Beloved, do not believe every spirit, but test the spirits to see whether they are from God, for many false prophets have gone out into the world. 2 By this you know the Spirit of God: every spirit that confesses that Jesus Christ has come in the flesh is from God, 3 and every spirit that does not confess Jesus is not from God."
                       }
                   ]
    },
    {
        "id":  67,
        "number":  67,
        "statement":  "A Worshipper",
        "declaration":  "I am A Worshipper",
        "stone":  "Imperial Topaz",
        "image":  "Worshipper - Imperial Topaz.png",
        "imagePath":  "assets/gems/gem-67.png",
        "verseCount":  27,
        "verses":  [
                       {
                           "reference":  "Job 1:13-22",
                           "text":  "Now there was a day when his sons and daughters were eating and drinking wine in their oldest brother\u0027s house, 14 and there came a messenger to Job and said, “The oxen were plowing and the donkeys feeding beside them, 15 and the Sabeans fell upon them and took them and struck down the servants with the edge of the sword, and I alone have escaped to tell you.” 16 While he was yet speaking, there came another and said, “The fire of God fell from heaven and burned up the sheep and the servants and consumed them, and I alone have escaped to tell you.” 17 While he was yet speaking, there came another and said, “The Chaldeans formed three groups and made a raid on the camels and took them and struck down the servants with the edge of the sword, and I alone have escaped to tell you.” 18 While he was yet speaking, there came another and said, “Your sons and daughters were eating and drinking wine in their oldest brother\u0027s house, 19 and behold, a great wind came across the wilderness and struck the four corners of the house, and it fell upon the young people, and they are dead, and I alone have escaped to tell you.” 20 Then Job arose and tore his robe and shaved his head and fell on the ground and worshiped. 21 And he said, “Naked I came from my mother\u0027s womb, and naked shall I return. The Lord gave, and the Lord has taken away; blessed be the name of the Lord.” 22 In all this Job did not sin or charge God with wrong."
                       },
                       {
                           "reference":  "Psalm 9:1-2",
                           "text":  "I will give thanks to the Lord with my whole heart; I will recount all of your wonderful deeds.\n2 I will be glad and exult in you; I will sing praise to your name, O Most High."
                       },
                       {
                           "reference":  "Psalm 13:5-6",
                           "text":  "But I have trusted in your steadfast love; my heart shall rejoice in your salvation.\n6 I will sing to the Lord, because he has dealt bountifully with me."
                       },
                       {
                           "reference":  "Psalm 29:2",
                           "text":  "Ascribe to the Lord the glory due his name;\nworship the Lord in the splendor of holiness."
                       },
                       {
                           "reference":  "Psalm 42:11",
                           "text":  ""
                       },
                       {
                           "reference":  "Psalm 63:3-4",
                           "text":  ""
                       },
                       {
                           "reference":  "Psalm 71:8",
                           "text":  ""
                       },
                       {
                           "reference":  "Psalm 95:2-6",
                           "text":  ""
                       },
                       {
                           "reference":  "Psalm 96:9",
                           "text":  ""
                       },
                       {
                           "reference":  "Psalm 99:5",
                           "text":  ""
                       },
                       {
                           "reference":  "Psalm 100",
                           "text":  "Make a joyful noise to the Lord, all the earth!\n2 Serve the Lord with gladness!\nCome into his presence with singing!\n3 Know that the Lord, he is God!\nIt is he who made us, and we are his;\nwe are his people, and the sheep of his pasture.\n4 Enter his gates with thanksgiving,\nand his courts with praise!\nGive thanks to him; bless his name!\n5 For the Lord is good;\nhis steadfast love endures forever,\nand his faithfulness to all generations."
                       },
                       {
                           "reference":  "Psalm 103",
                           "text":  ""
                       },
                       {
                           "reference":  "Psalm 105:1",
                           "text":  ""
                       },
                       {
                           "reference":  "Psalm 145:3",
                           "text":  ""
                       },
                       {
                           "reference":  "Psalm 150:6",
                           "text":  ""
                       },
                       {
                           "reference":  "Isaiah 25:1-2",
                           "text":  "O Lord, you are my God;\nI will exalt you; I will praise your name,\nfor you have done wonderful things,\nplans formed of old, faithful and sure."
                       },
                       {
                           "reference":  "Habakkuk 3:17-18",
                           "text":  "Though the fig tree should not blossom,\nnor fruit be on the vines,\nthe produce of the olive fail\nand the fields yield no food,\nthe flock be cut off from the fold\nand there be no herd in the stalls,\n18 yet I will rejoice in the Lord;\nI will take joy in the God of my salvation."
                       },
                       {
                           "reference":  "Matthew 21:9",
                           "text":  "Now when they drew near to Jerusalem and came to Bethphage, to the Mount of Olives, then Jesus sent two disciples, 2 saying to them, “Go into the village in front of you, and immediately you will find a donkey tied, and a colt with her. Untie them and bring them to me. 3 If anyone says anything to you, you shall say, ‘The Lord needs them,’ and he will send them at once.” 4 This took place to fulfill what was spoken by the prophet, saying,\n5 “Say to the daughter of Zion,\n‘Behold, your king is coming to you,\nhumble, and mounted on a donkey,\non a colt, the foal of a beast of burden.’”\n6 The disciples went and did as Jesus had directed them. 7 They brought the donkey and the colt and put on them their cloaks, and he sat on them. 8 Most of the crowd spread their cloaks on the road, and others cut branches from the trees and spread them on the road. 9 And the crowds that went before him and that followed him were shouting, “Hosanna to the Son of David! Blessed is he who comes in the name of the Lord! Hosanna in the highest!” 10 And when he entered Jerusalem, the whole city was stirred up, saying, “Who is this?” 11 And the crowds said, “This is the prophet Jesus, from Nazareth of Galilee.”"
                       },
                       {
                           "reference":  "Luke 4:5-8",
                           "text":  "And the devil took him up and showed him all the kingdoms of the world in a moment of time, 6 and said to him, “To you I will give all this authority and their glory, for it has been delivered to me, and I give it to whom I will. 7 If you, then, will worship me, it will all be yours.” 8 And Jesus answered him, “It is written,\n“‘You shall worship the Lord your God,\nand him only shall you serve.’”"
                       },
                       {
                           "reference":  "John 4:20-26",
                           "text":  "Our fathers worshiped on this mountain, but you say that in Jerusalem is the place where people ought to worship.” 21 Jesus said to her, “Woman, believe me, the hour is coming when neither on this mountain nor in Jerusalem will you worship the Father. 22 You worship what you do not know; we worship what we know, for salvation is from the Jews. 23 But the hour is coming, and is now here, when the true worshipers will worship the Father in spirit and truth, for the Father is seeking such people to worship him. 24 God is spirit, and those who worship him must worship in spirit and truth.” 25 The woman said to him, “I know that Messiah is coming (he who is called Christ). When he comes, he will tell us all things.” 26 Jesus said to her, “I who speak to you am he.”"
                       },
                       {
                           "reference":  "Acts 16:25-26",
                           "text":  "About midnight Paul and Silas were praying and singing hymns to God, and the prisoners were listening to them, 26 and suddenly there was a great earthquake, so that the foundations of the prison were shaken. And immediately all the doors were opened, and everyone\u0027s bonds were unfastened."
                       },
                       {
                           "reference":  "Romans 12:1-2",
                           "text":  "I appeal to you therefore, brothers, by the mercies of God, to present your bodies as a living sacrifice, holy and acceptable to God, which is your spiritual worship. 2 Do not be conformed to this world, but be transformed by the renewal of your mind, that by testing you may discern what is the will of God, what is good and acceptable and perfect."
                       },
                       {
                           "reference":  "Philippians 2:5-11",
                           "text":  "Have this mind among yourselves, which is yours in Christ Jesus, 6 who, though he was in the form of God, did not count equality with God a thing to be grasped, 7 but emptied himself, by taking the form of a servant, being born in the likeness of men. 8 And being found in human form, he humbled himself by becoming obedient to the point of death, even death on a cross. 9 Therefore God has highly exalted him and bestowed on him the name that is above every name, 10 so that at the name of Jesus every knee should bow, in heaven and on earth and under the earth, 11 and every tongue confess that Jesus Christ is Lord, to the glory of God the Father."
                       },
                       {
                           "reference":  "Colossians 3:16-17",
                           "text":  "Let the word of Christ dwell in you richly, teaching and admonishing one another in all wisdom, singing psalms and hymns and spiritual songs, with thankfulness in your hearts to God. 17 And whatever you do, in word or deed, do everything in the name of the Lord Jesus, giving thanks to God the Father through him."
                       },
                       {
                           "reference":  "Hebrews 12:28-29",
                           "text":  "Therefore let us be grateful for receiving a kingdom that cannot be shaken, and thus let us offer to God acceptable worship, with reverence and awe, 29 for our God is a consuming fire."
                       },
                       {
                           "reference":  "Hebrews 13:15",
                           "text":  "Through him (Jesus) then let us continually offer up a sacrifice of praise to God, that is, the fruit of lips that acknowledge his name. 16 Do not neglect to do good and to share what you have, for such sacrifices are pleasing to God."
                       },
                       {
                           "reference":  "Revelation 14:7",
                           "text":  ""
                       }
                   ]
    },
    {
        "id":  68,
        "number":  68,
        "statement":  "Content",
        "declaration":  "I am Content",
        "stone":  "Swiss Blue Topaz",
        "image":  "Content - Swiss Blue Topaz.png",
        "imagePath":  "assets/gems/gem-68.png",
        "verseCount":  21,
        "verses":  [
                       {
                           "reference":  "Psalm 16:11",
                           "text":  "You make known to me the path of life; in your presence there is fullness of joy; at your right hand are pleasures forevermore."
                       },
                       {
                           "reference":  "Psalm 37:3-4",
                           "text":  "Trust in the Lord and do good; dwell in the land and befriend faithfulness.\n4 Delight yourself in the Lord, and he will give you the desires of your heart."
                       },
                       {
                           "reference":  "Proverbs 14:30",
                           "text":  "A tranquil heart gives life to the flesh, but envy makes the bones rot."
                       },
                       {
                           "reference":  "Proverbs 16:8",
                           "text":  "Better is a little with righteousness than great revenues with injustice."
                       },
                       {
                           "reference":  "Proverbs 19:23",
                           "text":  "The fear of the Lord leads to life, and whoever has it rests satisfied; he will not be visited by harm."
                       },
                       {
                           "reference":  "Proverbs 30:8-9",
                           "text":  "Remove far from me falsehood and lying; give me neither poverty nor riches; feed me with the food that is needful for me, 9 lest I be full and deny you and say, “Who is the Lord?” or lest I be poor and steal and profane the name of my God."
                       },
                       {
                           "reference":  "Ecclesiastes 3:9-13",
                           "text":  "What gain has the worker from his toil? 10 I have seen the business that God has given to the children of man to be busy with. 11 He has made everything beautiful in its time. Also, he has put eternity into man\u0027s heart, yet so that he cannot find out what God has done from the beginning to the end. 12 I perceived that there is nothing better for them than to be joyful and to do good as long as they live; 13 also that everyone should eat and drink and take pleasure in all his toil—this is God\u0027s gift to man."
                       },
                       {
                           "reference":  "Ecclesiastes 5:10-12",
                           "text":  "He who loves money will not be satisfied with money, nor he who loves wealth with his income; this also is vanity. 11 When goods increase, they increase who eat them, and what advantage has their owner but to see them with his eyes? 12 Sweet is the sleep of a laborer, whether he eats little or much, but the full stomach of the rich will not let him sleep."
                       },
                       {
                           "reference":  "Habakkuk 3:17-19",
                           "text":  "Though the fig tree should not blossom,\nnor fruit be on the vines,\nthe produce of the olive fail\nand the fields yield no food,\nthe flock be cut off from the fold\nand there be no herd in the stalls,\n18 yet I will rejoice in the Lord;\nI will take joy in the God of my salvation.\n19 God, the Lord, is my strength;\nhe makes my feet like the deer\u0027s;\nhe makes me tread on my high places."
                       },
                       {
                           "reference":  "Matthew 6:19-34",
                           "text":  "“Do not lay up for yourselves treasures on earth, where moth and rust destroy and where thieves break in and steal, 20 but lay up for yourselves treasures in heaven, where neither moth nor rust destroys and where thieves do not break in and steal. 21 For where your treasure is, there your heart will be also. 22 “The eye is the lamp of the body. So, if your eye is healthy, your whole body will be full of light, 23 but if your eye is bad, your whole body will be full of darkness. If then the light in you is darkness, how great is the darkness! 24 “No one can serve two masters, for either he will hate the one and love the other, or he will be devoted to the one and despise the other. You cannot serve God and money. 25 “Therefore I tell you, do not be anxious about your life, what you will eat or what you will drink, nor about your body, what you will put on. Is not life more than food, and the body more than clothing? 26 Look at the birds of the air: they neither sow nor reap nor gather into barns, and yet your heavenly Father feeds them. Are you not of more value than they? 27 And which of you by being anxious can add a single hour to his span of life? 28 And why are you anxious about clothing? Consider the lilies of the field, how they grow: they neither toil nor spin, 29 yet I tell you, even Solomon in all his glory was not arrayed like one of these. 30 But if God so clothes the grass of the field, which today is alive and tomorrow is thrown into the oven, will he not much more clothe you, O you of little faith? 31 Therefore do not be anxious, saying, ‘What shall we eat?’ or ‘What shall we drink?’ or ‘What shall we wear?’ 32 For the Gentiles seek after all these things, and your heavenly Father knows that you need them all. 33 But seek first the kingdom of God and his righteousness, and all these things will be added to you. 34 “Therefore do not be anxious about tomorrow, for tomorrow will be anxious for itself. Sufficient for the day is its own trouble."
                       },
                       {
                           "reference":  "Luke 12:13-21",
                           "text":  "Someone in the crowd said to him, “Teacher, tell my brother to divide the inheritance with me.” 14 But he said to him, “Man, who made me a judge or arbitrator over you?”15 And he said to them, “Take care, and be on your guard against all covetousness, for one\u0027s life does not consist in the abundance of his possessions.” 16 And he told them a parable, saying, “The land of a rich man produced plentifully, 17 and he thought to himself, ‘What shall I do, for I have nowhere to store my crops?’ 18 And he said, ‘I will do this: I will tear down my barns and build larger ones, and there I will store all my grain and my goods. 19 And I will say to my soul, “Soul, you have ample goods laid up for many years; relax, eat, drink, be merry.”’ 20 But God said to him, ‘Fool! This night your soul is required of you, and the things you have prepared, whose will they be?’ 21 So is the one who lays up treasure for himself and is not rich toward God.”"
                       },
                       {
                           "reference":  "1 Corinthians 7:17-24",
                           "text":  "Only let each person lead the life that the Lord has assigned to him, and to which God has called him. This is my rule in all the churches. 18 Was anyone at the time of his call already circumcised? Let him not seek to remove the marks of circumcision. Was anyone at the time of his call uncircumcised? Let him not seek circumcision. 19 For neither circumcision counts for anything nor uncircumcision, but keeping the commandments of God. 20 Each one should remain in the condition in which he was called. 21 Were you a bondservant when called? Do not be concerned about it. (But if you can gain your freedom, avail yourself of the opportunity.) 22 For he who was called in the Lord as a bondservant is a freedman of the Lord. Likewise he who was free when called is a bondservant of Christ. 23 You were bought with a price; do not become bondservants of men. 24 So, brothers, in whatever condition each was called, there let him remain with God."
                       },
                       {
                           "reference":  "2 Corinthians 12:7-10",
                           "text":  "So to keep me from becoming conceited because of the surpassing greatness of the revelations, a thorn was given me in the flesh, a messenger of Satan to harass me, to keep me from becoming conceited. 8 Three times I pleaded with the Lord about this, that it should leave me. 9 But he said to me, “My grace is sufficient for you, for my power is made perfect in weakness.” Therefore I will boast all the more gladly of my weaknesses, so that the power of Christ may rest upon me. 10 For the sake of Christ, then, I am content with weaknesses, insults, hardships, persecutions, and calamities. For when I am weak, then I am strong."
                       },
                       {
                           "reference":  "Philippians 3:7-11",
                           "text":  "But whatever gain I had, I counted as loss for the sake of Christ. 8 Indeed, I count everything as loss because of the surpassing worth of knowing Christ Jesus my Lord. For his sake I have suffered the loss of all things and count them as rubbish, in order that I may gain Christ 9 and be found in him, not having a righteousness of my own that comes from the law, but that which comes through faith in Christ, the righteousness from God that depends on faith—10 that I may know him and the power of his resurrection, and may share his sufferings, becoming like him in his death, 11 that by any means possible I may attain the resurrection from the dead."
                       },
                       {
                           "reference":  "Philippians 4:11-13",
                           "text":  "Not that I am speaking of being in need, for I have learned, in whatever situation I am, to be content. 12 I know how to be brought low, and I know how to abound. In any and every circumstance, I have learned the secret of facing plenty and hunger, abundance and need. 13 I can do all things through him who strengthens me."
                       },
                       {
                           "reference":  "Philippians 4:19",
                           "text":  "And my God will supply every need of yours according to his riches in glory in Christ Jesus."
                       },
                       {
                           "reference":  "1 Thessalonians 5:16-18",
                           "text":  "Rejoice always, 17 pray without ceasing, 18 give thanks in all circumstances; for this is the will of God in Christ Jesus for you."
                       },
                       {
                           "reference":  "1 Timothy 6:6-10",
                           "text":  "But godliness with contentment is great gain, 7 for we brought nothing into the world, and we cannot take anything out of the world. 8 But if we have food and clothing, with these we will be content. 9 But those who desire to be rich fall into temptation, into a snare, into many senseless and harmful desires that plunge people into ruin and destruction. 10 For the love of money is a root of all kinds of evils. It is through this craving that some have wandered away from the faith and pierced themselves with many pangs."
                       },
                       {
                           "reference":  "1 Timothy 6:17-19",
                           "text":  "As for the rich in this present age, charge them not to be haughty, nor to set their hopes on the uncertainty of riches, but on God, who richly provides us with everything to enjoy. 18 They are to do good, to be rich in good works, to be generous and ready to share, 19 thus storing up treasure for themselves as a good foundation for the future, so that they may take hold of that which is truly life."
                       },
                       {
                           "reference":  "Hebrews 13:5-6",
                           "text":  "Keep your life free from love of money, and be content with what you have, for he has said, “I will never leave you nor forsake you.” 6 So we can confidently say,\n“The Lord is my helper;\nI will not fear;\nwhat can man do to me?”"
                       },
                       {
                           "reference":  "James 4:1-8",
                           "text":  "What causes quarrels and what causes fights among you? Is it not this, that your passions are at war within you? 2 You desire and do not have, so you murder. You covet and cannot obtain, so you fight and quarrel. You do not have, because you do not ask. 3 You ask and do not receive, because you ask wrongly, to spend it on your passions. 4 You adulterous people! Do you not know that friendship with the world is enmity with God? Therefore whoever wishes to be a friend of the world makes himself an enemy of God. 5 Or do you suppose it is to no purpose that the Scripture says, “He yearns jealously over the spirit that he has made to dwell in us”? 6 But he gives more grace. Therefore it says, “God opposes the proud but gives grace to the humble.”7 Submit yourselves therefore to God. Resist the devil, and he will flee from you. 8 Draw near to God, and he will draw near to you. Cleanse your hands, you sinners, and purify your hearts, you double-minded."
                       }
                   ]
    },
    {
        "id":  69,
        "number":  69,
        "statement":  "Humble",
        "declaration":  "I am Humble",
        "stone":  "Oakstone",
        "image":  "Humble - Oakstone.png",
        "imagePath":  "assets/gems/gem-69.png",
        "verseCount":  19,
        "verses":  [
                       {
                           "reference":  "2 Chronicles 7:14",
                           "text":  "If my people who are called by my name humble themselves and pray and seek my face and turn from their wicked ways, then I will hear from heaven and will forgive their sin and heal their land."
                       },
                       {
                           "reference":  "Psalm 25:8-9",
                           "text":  "Good and upright is the Lord; therefore he instructs sinners in the way. He leads the humble in what is right and teaches the humble his way."
                       },
                       {
                           "reference":  "Psalm 149:4",
                           "text":  "For the Lord takes pleasure in his people; he adorns the humble with salvation."
                       },
                       {
                           "reference":  "Proverbs 15:33",
                           "text":  "The fear of the Lord is instruction in wisdom, and humility comes before honor."
                       },
                       {
                           "reference":  "Proverbs 22:4",
                           "text":  "The reward for humility and fear of the Lord is riches and honor and life."
                       },
                       {
                           "reference":  "Micah 6:8",
                           "text":  "He has told you, O man, what is good; and what does the Lord require of you but to do justice, and to love kindness, and to walk humbly with your God?"
                       },
                       {
                           "reference":  "Matthew 18:1-4",
                           "text":  "At that time the disciples came to Jesus, saying, “Who is the greatest in the kingdom of heaven?” 2 And calling to him a child, he put him in the midst of them 3 and said, “Truly, I say to you, unless you turn and become like children, you will never enter the kingdom of heaven. 4 Whoever humbles himself like this child is the greatest in the kingdom of heaven."
                       },
                       {
                           "reference":  "Matthew 23:11-12",
                           "text":  "The greatest among you shall be your servant. Whoever exalts himself will be humbled, and whoever humbles himself will be exalted."
                       },
                       {
                           "reference":  "Mark 9:35",
                           "text":  "And he sat down and called the twelve. And he said to them, “If anyone would be first, he must be last of all and servant of all.”"
                       },
                       {
                           "reference":  "Luke 14:7-11",
                           "text":  "Now he told a parable to those who were invited, when he noticed how they chose the places of honor, saying to them, 8 “When you are invited by someone to a wedding feast, do not sit down in a place of honor, lest someone more distinguished than you be invited by him, 9 and he who invited you both will come and say to you, ‘Give your place to this person,’ and then you will begin with shame to take the lowest place. 10 But when you are invited, go and sit in the lowest place, so that when your host comes, he may say to you, ‘Friend, move up higher.’ Then you will be honored in the presence of all who sit at table with you. 11 For everyone who exalts himself will be humbled, and he who humbles himself will be exalted.”"
                       },
                       {
                           "reference":  "Romans 12:3",
                           "text":  "For by the grace given to me I say to everyone among you not to think of himself more highly than he ought to think, but to think with sober judgment, each according to the measure of faith that God has assigned."
                       },
                       {
                           "reference":  "Romans 12:16",
                           "text":  "Live in harmony with one another. Do not be haughty, but associate with the lowly. Never be wise in your own sight."
                       },
                       {
                           "reference":  "Galatians 5:13",
                           "text":  "For you were called to freedom, brothers. Only do not use your freedom as an opportunity for the flesh, but through love serve one another."
                       },
                       {
                           "reference":  "Ephesians 4:1-3",
                           "text":  "I therefore, a prisoner for the Lord, urge you to walk in a manner worthy of the calling to which you have been called, 2 with all humility and gentleness, with patience, bearing with one another in love, 3 eager to maintain the unity of the Spirit in the bond of peace."
                       },
                       {
                           "reference":  "Philippians 2:3-11",
                           "text":  "Do nothing from selfish ambition or conceit, but in humility count others more significant than yourselves. 4 Let each of you look not only to his own interests, but also to the interests of others. 5 Have this mind among yourselves, which is yours in Christ Jesus, 6 who, though he was in the form of God, did not count equality with God a thing to be grasped, 7 but emptied himself, by taking the form of a servant, being born in the likeness of men. 8 And being found in human form, he humbled himself by becoming obedient to the point of death, even death on a cross. 9 Therefore God has highly exalted him and bestowed on him the name that is above every name, 10 so that at the name of Jesus every knee should bow, in heaven and on earth and under the earth, 11 and every tongue confess that Jesus Christ is Lord, to the glory of God the Father."
                       },
                       {
                           "reference":  "Colossians 3:12",
                           "text":  "Put on then, as God\u0027s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience,"
                       },
                       {
                           "reference":  "James 4:6-10",
                           "text":  "But he gives more grace. Therefore it says, “God opposes the proud but gives grace to the humble.”7 Submit yourselves therefore to God. Resist the devil, and he will flee from you. 8 Draw near to God, and he will draw near to you. Cleanse your hands, you sinners, and purify your hearts, you double-minded. 9 Be wretched and mourn and weep. Let your laughter be turned to mourning and your joy to gloom. 10 Humble yourselves before the Lord, and he will exalt you."
                       },
                       {
                           "reference":  "1 Peter 3:8",
                           "text":  "Finally, all of you, have unity of mind, sympathy, brotherly love, a tender heart, and a humble mind."
                       },
                       {
                           "reference":  "1 Peter 5:5-6",
                           "text":  "Likewise, you who are younger, be subject to the elders. Clothe yourselves, all of you, with humility toward one another, for “God opposes the proud but gives grace to the humble.” Humble yourselves, therefore, under the mighty hand of God so that at the proper time he may exalt you."
                       }
                   ]
    },
    {
        "id":  70,
        "number":  70,
        "statement":  "Hopeful",
        "declaration":  "I am Hopeful",
        "stone":  "Amber",
        "image":  "Hopeful - Amber.png",
        "imagePath":  "assets/gems/gem-70.png",
        "verseCount":  20,
        "verses":  [
                       {
                           "reference":  "Job 13:15a",
                           "text":  "Though he slay me, I will hope in him."
                       },
                       {
                           "reference":  "Psalm 33:18-22",
                           "text":  "Behold, the eye of the Lord is on those who fear him, on those who hope in his steadfast love,\n19 that he may deliver their soul from death and keep them alive in famine.\n20 Our soul waits for the Lord; he is our help and our shield.\n21 For our heart is glad in him, because we trust in his holy name.\n22 Let your steadfast love, O Lord, be upon us, even as we hope in you."
                       },
                       {
                           "reference":  "Psalm 39:7-8",
                           "text":  "“And now, O Lord, for what do I wait? My hope is in you.\n8 Deliver me from all my transgressions."
                       },
                       {
                           "reference":  "Psalm 42:5",
                           "text":  "Why are you cast down, O my soul, and why are you in turmoil within me?\nHope in God; for I shall again praise him, my salvation 6 and my God."
                       },
                       {
                           "reference":  "Psalm 62:5-7",
                           "text":  "For God alone, O my soul, wait in silence, for my hope is from him.\n6 He only is my rock and my salvation, my fortress; I shall not be shaken.\n7 On God rests my salvation and my glory; my mighty rock, my refuge is God."
                       },
                       {
                           "reference":  "Psalm 146:3-9",
                           "text":  "Put not your trust in princes, in a son of man, in whom there is no salvation.\n4 When his breath departs, he returns to the earth; on that very day his plans perish.\n5 Blessed is he whose help is the God of Jacob, whose hope is in the Lord his God,\n6 who made heaven and earth, the sea, and all that is in them, who keeps faith forever;\n7 who executes justice for the oppressed, who gives food to the hungry. The Lord sets the prisoners free;\n8 the Lord opens the eyes of the blind. The Lord lifts up those who are bowed down; the Lord loves the righteous.\n9 The Lord watches over the sojourners; he upholds the widow and the fatherless, but the way of the wicked he brings to ruin."
                       },
                       {
                           "reference":  "Lamentations 3:21-4",
                           "text":  "But this I call to mind, and therefore I have hope:\n22 The steadfast love of the Lord never ceases; his mercies never come to an end;\n23 they are new every morning; great is your faithfulness.\n24 “The Lord is my portion,” says my soul, “therefore I will hope in him.”"
                       },
                       {
                           "reference":  "Romans 5:2-5",
                           "text":  "Therefore, since we have been justified by faith, we have peace with God through our Lord Jesus Christ. 2 Through him we have also obtained access by faith into this grace in which we stand, and we rejoice in hope of the glory of God. 3 Not only that, but we rejoice in our sufferings, knowing that suffering produces endurance, 4 and endurance produces character, and character produces hope, 5 and hope does not put us to shame, because God\u0027s love has been poured into our hearts through the Holy Spirit who has been given to us."
                       },
                       {
                           "reference":  "Romans 15:13",
                           "text":  "May the God of hope fill you with all joy and peace in believing, so that by the power of the Holy Spirit you may abound in hope."
                       },
                       {
                           "reference":  "1 Corinthians 15:16-21",
                           "text":  "For if the dead are not raised, not even Christ has been raised. 17 And if Christ has not been raised, your faith is futile and you are still in your sins. 18 Then those also who have fallen asleep in Christ have perished. 19 If in Christ we have hope in this life only, we are of all people most to be pitied. 20 But in fact Christ has been raised from the dead, the firstfruits of those who have fallen asleep. 21 For as by a man came death, by a man has come also the resurrection of the dead."
                       },
                       {
                           "reference":  "Ephesians 1:15-23",
                           "text":  "For this reason, because I have heard of your faith in the Lord Jesus and your love toward all the saints, 16 I do not cease to give thanks for you, remembering you in my prayers, 17 that the God of our Lord Jesus Christ, the Father of glory, may give you the Spirit of wisdom and of revelation in the knowledge of him, 18 having the eyes of your hearts enlightened, that you may know what is the hope to which he has called you, what are the riches of his glorious inheritance in the saints, 19 and what is the immeasurable greatness of his power toward us who believe, according to the working of his great might 20 that he worked in Christ when he raised him from the dead and seated him at his right hand in the heavenly places, 21 far above all rule and authority and power and dominion, and above every name that is named, not only in this age but also in the one to come. 22 And he put all things under his feet and gave him as head over all things to the church, 23 which is his body, the fullness of him who fills all in all."
                       },
                       {
                           "reference":  "Philippians 1:6",
                           "text":  "And I am sure of this, that he who began a good work in you will bring it to completion at the day of Jesus Christ."
                       },
                       {
                           "reference":  "Colossians 1:25-27",
                           "text":  "I became a minister according to the stewardship from God that was given to me for you, to make the word of God fully known, 26 the mystery hidden for ages and generations but now revealed to his saints. 27 To them God chose to make known how great among the Gentiles are the riches of the glory of this mystery, which is Christ in you, the hope of glory."
                       },
                       {
                           "reference":  "1 Thessalonians 4:13-18",
                           "text":  "But we do not want you to be uninformed, brothers, about those who are asleep, that you may not grieve as others do who have no hope. 14 For since we believe that Jesus died and rose again, even so, through Jesus, God will bring with him those who have fallen asleep. 15 For this we declare to you by a word from the Lord, that we who are alive, who are left until the coming of the Lord, will not precede those who have fallen asleep. 16 For the Lord himself will descend from heaven with a cry of command, with the voice of an archangel, and with the sound of the trumpet of God. And the dead in Christ will rise first. 17 Then we who are alive, who are left, will be caught up together with them in the clouds to meet the Lord in the air, and so we will always be with the Lord.18 Therefore encourage one another with these words."
                       },
                       {
                           "reference":  "1 Timothy 4:10",
                           "text":  "For to this end we toil and strive, because we have our hope set on the living God, who is the Savior of all people, especially of those who believe."
                       },
                       {
                           "reference":  "Hebrews 7:23-25",
                           "text":  "The former priests were many in number, because they were prevented by death from continuing in office, 24 but he holds his priesthood permanently, because he continues forever. 25 Consequently, he is able to save to the uttermost those who draw near to God through him, since he always lives to make intercession for them."
                       },
                       {
                           "reference":  "1 Peter 1:3-5",
                           "text":  "Blessed be the God and Father of our Lord Jesus Christ! According to his great mercy, he has caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead,4 to an inheritance that is imperishable, undefiled, and unfading, kept in heaven for you, 5 who by God\u0027s power are being guarded through faith for a salvation ready to be revealed in the last time."
                       },
                       {
                           "reference":  "1 Peter 1:13",
                           "text":  "Therefore, preparing your minds for action, and being sober-minded, set your hope fully on the grace that will be brought to you at the revelation of Jesus Christ."
                       },
                       {
                           "reference":  "1 Peter 3:13-17",
                           "text":  "Now who is there to harm you if you are zealous for what is good? 14 But even if you should suffer for righteousness\u0027 sake, you will be blessed. Have no fear of them, nor be troubled, 15 but in your hearts honor Christ the Lord as holy, always being prepared to make a defense to anyone who asks you for a reason for the hope that is in you; yet do it with gentleness and respect, 16 having a good conscience, so that, when you are slandered, those who revile your good behavior in Christ may be put to shame. 17 For it is better to suffer for doing good, if that should be God\u0027s will, than for doing evil."
                       },
                       {
                           "reference":  "1 John 3:2-3",
                           "text":  "Beloved, we are God\u0027s children now, and what we will be has not yet appeared; but we know that when he appears we shall be like him, because we shall see him as he is. 3 And everyone who thus hopes in him purifies himself as he is pure."
                       }
                   ]
    },
    {
        "id":  71,
        "number":  71,
        "statement":  "Joyful",
        "declaration":  "I am Joyful",
        "stone":  "Jelly Opal",
        "image":  "Joyful - Jelly Opal.png",
        "imagePath":  "assets/gems/gem-71.png",
        "verseCount":  30,
        "verses":  [
                       {
                           "reference":  "Psalm 16:5-11",
                           "text":  "The Lord is my chosen portion and my cup; you hold my lot.\n6 The lines have fallen for me in pleasant places; indeed, I have a beautiful inheritance.\n7 I bless the Lord who gives me counsel; in the night also my heart instructs me.\n8 I have set the Lord always before me; because he is at my right hand, I shall not be shaken.\n9 Therefore my heart is glad, and my whole being rejoices; my flesh also dwells secure.\n10 For you will not abandon my soul to Sheol, or let your holy one see corruption.\n11 You make known to me the path of life; in your presence there is fullness of joy; at your right hand are pleasures forevermore."
                       },
                       {
                           "reference":  "Psalm 37:4",
                           "text":  "Delight yourself in the Lord, and he will give you the desires of your heart."
                       },
                       {
                           "reference":  "Psalm 71:23",
                           "text":  "My lips will shout for joy, when I sing praises to you; my soul also, which you have redeemed."
                       },
                       {
                           "reference":  "Psalm 100:1-2",
                           "text":  "Make a joyful noise to the Lord, all the earth! 2Serve the Lord with gladness! Come into his presence with singing!"
                       },
                       {
                           "reference":  "Psalm 118:21-24",
                           "text":  "I thank you that you have answered me and have become my salvation.\n22 The stone that the builders rejected has become the cornerstone.\n23 This is the Lord\u0027s doing; it is marvelous in our eyes.\n24 This is the day that the Lord has made; let us rejoice and be glad in it."
                       },
                       {
                           "reference":  "Proverbs 10:28",
                           "text":  "The hope of the righteous brings joy."
                       },
                       {
                           "reference":  "Ecclesiastes 3:12-13",
                           "text":  ""
                       },
                       {
                           "reference":  "Isaiah 12:3",
                           "text":  "With joy you will draw water from the wells of salvation."
                       },
                       {
                           "reference":  "Isaiah 61:10",
                           "text":  "I will greatly rejoice in the Lord; my soul shall exult in my God, for he has clothed me with the garments of salvation; he has covered me with the robe of righteousness, as a bridegroom decks himself like a priest with a beautiful headdress, and as a bride adorns herself with her jewels."
                       },
                       {
                           "reference":  "Habakkuk 3:17-18",
                           "text":  "Though the fig tree should not blossom, nor fruit be on the vines, the produce of the olive fail and the fields yield no food, the flock be cut off from the fold and there be no herd in the stalls,18 yet I will rejoice in the Lord; I will take joy in the God of my salvation."
                       },
                       {
                           "reference":  "Nehemiah 8:10",
                           "text":  "The joy of the Lord is my strength."
                       },
                       {
                           "reference":  "Matthew 5:11-12",
                           "text":  "“Blessed are you when others revile you and persecute you and utter all kinds of evil against you falsely on my account. 12 Rejoice and be glad, for your reward is great in heaven, for so they persecuted the prophets who were before you."
                       },
                       {
                           "reference":  "Luke 2:10-11",
                           "text":  "And the angel said to them, “Fear not, for behold, I bring you good news of great joy that will be for all the people. 11 For unto you is born this day in the city of David a Savior, who is Christ the Lord."
                       },
                       {
                           "reference":  "Luke 10:17-20",
                           "text":  "The seventy-two returned with joy, saying, “Lord, even the demons are subject to us in your name!” 18 And he said to them, “I saw Satan fall like lightning from heaven. 19 Behold, I have given you authority to tread on serpents and scorpions, and over all the power of the enemy, and nothing shall hurt you. 20 Nevertheless, do not rejoice in this, that the spirits are subject to you, but rejoice that your names are written in heaven.”"
                       },
                       {
                           "reference":  "John 15:7-11",
                           "text":  "If you abide in me, and my words abide in you, ask whatever you wish, and it will be done for you. 8 By this my Father is glorified, that you bear much fruit and so prove to be my disciples. 9 As the Father has loved me, so have I loved you. Abide in my love. 10 If you keep my commandments, you will abide in my love, just as I have kept my Father\u0027s commandments and abide in his love. 11 These things I have spoken to you, that my joy may be in you, and that your joy may be full."
                       },
                       {
                           "reference":  "John 16:19-24",
                           "text":  "Jesus knew that they wanted to ask him, so he said to them, “Is this what you are asking yourselves, what I meant by saying, ‘A little while and you will not see me, and again a little while and you will see me’? 20 Truly, truly, I say to you, you will weep and lament, but the world will rejoice. You will be sorrowful, but your sorrow will turn into joy. 21 When a woman is giving birth, she has sorrow because her hour has come, but when she has delivered the baby, she no longer remembers the anguish, for joy that a human being has been born into the world. 22 So also you have sorrow now, but I will see you again, and your hearts will rejoice, and no one will take your joy from you.23 In that day you will ask nothing of me. Truly, truly, I say to you, whatever you ask of the Father in my name, he will give it to you.24 Until now you have asked nothing in my name. Ask, and you will receive, that your joy may be full."
                       },
                       {
                           "reference":  "John 17:13 — The High Priestly Prayer",
                           "text":  "…But now I am coming to you, and these things I speak in the world, that they may have my joy fulfilled in themselves…"
                       },
                       {
                           "reference":  "Romans 5:6-11",
                           "text":  "For while we were still weak, at the right time Christ died for the ungodly. 7 For one will scarcely die for a righteous person—though perhaps for a good person one would dare even to die— 8 but God shows his love for us in that while we were still sinners, Christ died for us. 9 Since, therefore, we have now been justified by his blood, much more shall we be saved by him from the wrath of God. 10 For if while we were enemies we were reconciled to God by the death of his Son, much more, now that we are reconciled, shall we be saved by his life. 11 More than that, we also rejoice in God through our Lord Jesus Christ, through whom we have now received reconciliation."
                       },
                       {
                           "reference":  "Romans 12:12",
                           "text":  "Rejoice in hope, be patient in tribulation, be constant in prayer."
                       },
                       {
                           "reference":  "Romans 14:17",
                           "text":  "For the kingdom of God is not a matter of eating and drinking but of righteousness and peace and joy in the Holy Spirit."
                       },
                       {
                           "reference":  "Romans 15:13",
                           "text":  "May the God of hope fill you with all joy and peace in believing, so that by the power of the Holy Spirit you may abound in hope."
                       },
                       {
                           "reference":  "Galatians 5:22-23",
                           "text":  "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control; against such things there is no law."
                       },
                       {
                           "reference":  "Philippians 4:4-7",
                           "text":  "Rejoice in the Lord always; again I will say, rejoice. 5 Let your reasonableness be known to everyone. The Lord is at hand; 6 do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. 7 And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus."
                       },
                       {
                           "reference":  "Colossians 1:9-14",
                           "text":  "And so, from the day we heard, we have not ceased to pray for you, asking that you may be filled with the knowledge of his will in all spiritual wisdom and understanding, 10 so as to walk in a manner worthy of the Lord, fully pleasing to him: bearing fruit in every good work and increasing in the knowledge of God;11 being strengthened with all power, according to his glorious might, for all endurance and patience with joy; 12 giving thanks to the Father, who has qualified you to share in the inheritance of the saints in light.13 He has delivered us from the domain of darkness and transferred us to the kingdom of his beloved Son, 14 in whom we have redemption, the forgiveness of sins."
                       },
                       {
                           "reference":  "1 Thessalonians 5:16-18",
                           "text":  "Rejoice always,17 pray without ceasing, 18 give thanks in all circumstances; for this is the will of God in Christ Jesus for you."
                       },
                       {
                           "reference":  "Hebrews 12:1-2",
                           "text":  "Therefore, since we are surrounded by so great a cloud of witnesses, let us also lay aside every weight, and sin which clings so closely, and let us run with endurance the race that is set before us, 2 looking to Jesus, the founder and perfecter of our faith, who for the joy that was set before him endured the cross, despising the shame, and is seated at the right hand of the throne of God."
                       },
                       {
                           "reference":  "James 1:2-4",
                           "text":  "Count it all joy, my brothers, when you meet trials of various kinds, 3 for you know that the testing of your faith produces steadfastness. 4 And let steadfastness have its full effect, that you may be perfect and complete, lacking in nothing."
                       },
                       {
                           "reference":  "1 Peter 1:8-9",
                           "text":  "Though you have not seen him, you love him. Though you do not now see him, you believe in him and rejoice with joy that is inexpressible and filled with glory, 9 obtaining the outcome of your faith, the salvation of your souls."
                       },
                       {
                           "reference":  "1 Peter 4:12-14",
                           "text":  "Beloved, do not be surprised at the fiery trial when it comes upon you to test you, as though something strange were happening to you.13 But rejoice insofar as you share Christ\u0027s sufferings, that you may also rejoice and be glad when his glory is revealed. 14 If you are insulted for the name of Christ, you are blessed, because the Spirit of glory and of God rests upon you."
                       },
                       {
                           "reference":  "3 John 1:4",
                           "text":  "I have no greater joy than to hear that my children are walking in the truth."
                       }
                   ]
    },
    {
        "id":  72,
        "number":  72,
        "statement":  "A part of the Bride",
        "declaration":  "I am a part of the Bride",
        "stone":  "Gold Band",
        "image":  "Bride - Gold Band.png",
        "imagePath":  "assets/gems/gem-72.png",
        "verseCount":  10,
        "verses":  [
                       {
                           "reference":  "Isaiah 54:5",
                           "text":  "For your Maker is your husband, the Lord of hosts is his name; and the Holy One of Israel is your Redeemer, the God of the whole earth he is called."
                       },
                       {
                           "reference":  "Isaiah 62:1-5",
                           "text":  "For Zion\u0027s sake I will not keep silent, and for Jerusalem\u0027s sake I will not be quiet,\nuntil her righteousness goes forth as brightness, and her salvation as a burning torch.\n2 The nations shall see your righteousness, and all the kings your glory, and you shall be called by a new name that the mouth of the Lord will give.\n3 You shall be a crown of beauty in the hand of the Lord, and a royal diadem in the hand of your God.\n4 You shall no more be termed Forsaken, and your land shall no more be termed Desolate,\nbut you shall be called My Delight Is in Her, and your land Married;\nfor the Lord delights in you, and your land shall be married.\n5 For as a young man marries a young woman, so shall your sons marry you,\nand as the bridegroom rejoices over the bride, so shall your God rejoice over you."
                       },
                       {
                           "reference":  "Jeremiah 31:31-34",
                           "text":  "“Behold, the days are coming, declares the Lord, when I will make a new covenant with the house of Israel and the house of Judah, 32 not like the covenant that I made with their fathers on the day when I took them by the hand to bring them out of the land of Egypt, my covenant that they broke, though I was their husband, declares the Lord. 33 For this is the covenant that I will make with the house of Israel after those days, declares the Lord: I will put my law within them, and I will write it on their hearts. And I will be their God, and they shall be my people. 34 And no longer shall each one teach his neighbor and each his brother, saying, ‘Know the Lord,’ for they shall all know me, from the least of them to the greatest, declares the Lord. For I will forgive their iniquity, and I will remember their sin no more.”"
                       },
                       {
                           "reference":  "Ezekiel 16:8-14",
                           "text":  "“When I passed by you again and saw you, behold, you were at the age for love, and I spread the corner of my garment over you and covered your nakedness; I made my vow to you and entered into a covenant with you, declares the Lord God, and you became mine. 9 Then I bathed you with water and washed off your blood from you and anointed you with oil. 10 I clothed you also with embroidered cloth and shod you with fine leather. I wrapped you in fine linen and covered you with silk. 11 And I adorned you with ornaments and put bracelets on your wrists and a chain on your neck. 12 And I put a ring on your nose and earrings in your ears and a beautiful crown on your head. 13 Thus you were adorned with gold and silver, and your clothing was of fine linen and silk and embroidered cloth. You ate fine flour and honey and oil. You grew exceedingly beautiful and advanced to royalty. 14 And your renown went forth among the nations because of your beauty, for it was perfect through the splendor that I had bestowed on you, declares the Lord God."
                       },
                       {
                           "reference":  "Hosea 2:16-23",
                           "text":  "“And in that day, declares the Lord, you will call me ‘My Husband,’ and no longer will you call me ‘My Baal.’ 17 For I will remove the names of the Baals from her mouth, and they shall be remembered by name no more. 18 And I will make for them a covenant on that day with the beasts of the field, the birds of the heavens, and the creeping things of the ground. And I will abolish the bow, the sword, and war from the land, and I will make you lie down in safety. 19 And I will betroth you to me forever. I will betroth you to me in righteousness and in justice, in steadfast love and in mercy. 20 I will betroth you to me in faithfulness. And you shall know the Lord."
                       },
                       {
                           "reference":  "John 3:27-30",
                           "text":  "John answered, “A person cannot receive even one thing unless it is given him from heaven. 28 You yourselves bear me witness, that I said, ‘I am not the Christ, but I have been sent before him.’ 29 The one who has the bride is the bridegroom. The friend of the bridegroom, who stands and hears him, rejoices greatly at the bridegroom\u0027s voice. Therefore this joy of mine is now complete.30 He must increase, but I must decrease.”"
                       },
                       {
                           "reference":  "Ephesians 5:22-33",
                           "text":  "Wives, submit to your own husbands, as to the Lord. 23 For the husband is the head of the wife even as Christ is the head of the church, his body, and is himself its Savior. 24 Now as the church submits to Christ, so also wives should submit in everything to their husbands. 25 Husbands, love your wives, as Christ loved the church and gave himself up for her, 26 that he might sanctify her, having cleansed her by the washing of water with the word, 27 so that he might present the church to himself in splendor, without spot or wrinkle or any such thing, that she might be holy and without blemish. 28 In the same way husbands should love their wives as their own bodies. He who loves his wife loves himself. 29 For no one ever hated his own flesh, but nourishes and cherishes it, just as Christ does the church, 30 because we are members of his body. 31 “Therefore a man shall leave his father and mother and hold fast to his wife, and the two shall become one flesh.” 32 This mystery is profound, and I am saying that it refers to Christ and the church. 33 However, let each one of you love his wife as himself, and let the wife see that she respects her husband."
                       },
                       {
                           "reference":  "Revelation 19:6-9",
                           "text":  "Then I heard what seemed to be the voice of a great multitude, like the roar of many waters and like the sound of mighty peals of thunder, crying out,\n“Hallelujah!\nFor the Lord our God\nthe Almighty reigns.\n7 Let us rejoice and exult\nand give him the glory,\nfor the marriage of the Lamb has come,\nand his Bride has made herself ready;\n8 it was granted her to clothe herself\nwith fine linen, bright and pure”—\nfor the fine linen is the righteous deeds of the saints.\n9 And the angel said to me, “Write this: Blessed are those who are invited to the marriage supper of the Lamb.” And he said to me, “These are the true words of God.”"
                       },
                       {
                           "reference":  "Revelation 21:1-27",
                           "text":  "Then I saw a new heaven and a new earth, for the first heaven and the first earth had passed away, and the sea was no more. 2 And I saw the holy city, new Jerusalem, coming down out of heaven from God, prepared as a bride adorned for her husband. 3 And I heard a loud voice from the throne saying, “Behold, the dwelling place of God is with man. He will dwell with them, and they will be his people, and God himself will be with them as their God. 4 He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away.”\n5 And he who was seated on the throne said, “Behold, I am making all things new.” Also he said, “Write this down, for these words are trustworthy and true.” 6 And he said to me, “It is done! I am the Alpha and the Omega, the beginning and the end. To the thirsty I will give from the spring of the water of life without payment. 7 The one who conquers will have this heritage, and I will be his God and he will be my son. 8 But as for the cowardly, the faithless, the detestable, as for murderers, the sexually immoral, sorcerers, idolaters, and all liars, their portion will be in the lake that burns with fire and sulfur, which is the second death.”\nThe New Jerusalem\n9 Then came one of the seven angels who had the seven bowls full of the seven last plagues and spoke to me, saying, “Come, I will show you the Bride, the wife of the Lamb.” 10 And he carried me away in the Spirit to a great, high mountain, and showed me the holy city Jerusalem coming down out of heaven from God,11 having the glory of God, its radiance like a most rare jewel, like a jasper, clear as crystal. 12 It had a great, high wall, with twelve gates, and at the gates twelve angels, and on the gates the names of the twelve tribes of the sons of Israel were inscribed— 13 on the east three gates, on the north three gates, on the south three gates, and on the west three gates. 14 And the wall of the city had twelve foundations, and on them were the twelve names of the twelve apostles of the Lamb.\n15 And the one who spoke with me had a measuring rod of gold to measure the city and its gates and walls. 16 The city lies foursquare, its length the same as its width. And he measured the city with his rod, 12,000 stadia. Its length and width and height are equal. 17 He also measured its wall, 144 cubits by human measurement, which is also an angel\u0027s measurement. 18 The wall was built of jasper, while the city was pure gold, like clear glass. 19 The foundations of the wall of the city were adorned with every kind of jewel. The first was jasper, the second sapphire, the third agate, the fourth emerald, 20 the fifth onyx, the sixth carnelian, the seventh chrysolite, the eighth beryl, the ninth topaz, the tenth chrysoprase, the eleventh jacinth, the twelfth amethyst. 21 And the twelve gates were twelve pearls, each of the gates made of a single pearl, and the street of the city was pure gold, like transparent glass. 22 And I saw no temple in the city, for its temple is the Lord God the Almighty and the Lamb. 23 And the city has no need of sun or moon to shine on it, for the glory of God gives it light, and its lamp is the Lamb. 24 By its light will the nations walk, and the kings of the earth will bring their glory into it, 25 and its gates will never be shut by day—and there will be no night there. 26 They will bring into it the glory and the honor of the nations. 27 But nothing unclean will ever enter it, nor anyone who does what is detestable or false, but only those who are written in the Lamb\u0027s book of life."
                       },
                       {
                           "reference":  "Revelation 22:12-17",
                           "text":  "“Behold, I am coming soon, bringing my recompense with me, to repay each one for what he has done. 13 I am the Alpha and the Omega, the first and the last, the beginning and the end.” 14 Blessed are those who wash their robes, so that they may have the right to the tree of life and that they may enter the city by the gates. 15 Outside are the dogs and sorcerers and the sexually immoral and murderers and idolaters, and everyone who loves and practices falsehood. 16 “I, Jesus, have sent my angel to testify to you about these things for the churches. I am the root and the descendant of David, the bright morning star.” 17 The Spirit and the Bride say, “Come.” And let the one who hears say, “Come.” And let the one who is thirsty come; let the one who desires take the water of life without price."
                       }
                   ]
    },
    {
        "id":  73,
        "number":  73,
        "statement":  "Resurrected",
        "declaration":  "I am Resurrected / Raised to Life",
        "stone":  "Tsavorite Garnet",
        "image":  "Resurrected Tsavorite Garnet.jpeg",
        "imagePath":  "assets/gems/gem-73.jpeg",
        "verseCount":  12,
        "verses":  [
                       {
                           "reference":  "Isaiah 25:8",
                           "text":  "He will swallow up death forever; and the Lord God will wipe away tears from all faces, and the reproach of his people he will take away from all the earth, for the Lord has spoken."
                       },
                       {
                           "reference":  "John 6:38-40",
                           "text":  "For I have come down from heaven, not to do my own will but the will of him who sent me. 39 And this is the will of him who sent me, that I should lose nothing of all that he has given me, but raise it up on the last day. 40 For this is the will of my Father, that everyone who looks on the Son and believes in him should have eternal life, and I will raise him up on the last day.”"
                       },
                       {
                           "reference":  "John 6:52-58",
                           "text":  "The Jews then disputed among themselves, saying, “How can this man give us his flesh to eat?” 53 So Jesus said to them, “Truly, truly, I say to you, unless you eat the flesh of the Son of Man and drink his blood, you have no life in you. 54 Whoever feeds on my flesh and drinks my blood has eternal life, and I will raise him up on the last day. 55 For my flesh is true food, and my blood is true drink. 56 Whoever feeds on my flesh and drinks my blood abides in me, and I in him. 57 As the living Father sent me, and I live because of the Father, so whoever feeds on me, he also will live because of me. 58 This is the bread that came down from heaven, not like the bread the fathers ate, and died. Whoever feeds on this bread will live forever.”"
                       },
                       {
                           "reference":  "John 11:21-26",
                           "text":  "Martha said to Jesus, “Lord, if you had been here, my brother would not have died. 22 But even now I know that whatever you ask from God, God will give you.”23 Jesus said to her, “Your brother will rise again.” 24 Martha said to him, “I know that he will rise again in the resurrection on the last day.” 25 Jesus said to her, “I am the resurrection and the life. Whoever believes in me, though he die, yet shall he live,26 and everyone who lives and believes in me shall never die. Do you believe this?”27 She said to him, “Yes, Lord; I believe that you are the Christ, the Son of God, who is coming into the world.”"
                       },
                       {
                           "reference":  "Acts 24:14-15",
                           "text":  "But this I confess to you, that according to the Way, which they call a sect, I worship the God of our fathers, believing everything laid down by the Law and written in the Prophets, 15 having a hope in God, which these men themselves accept, that there will be a resurrection of both the just and the unjust."
                       },
                       {
                           "reference":  "Romans 6:4-5",
                           "text":  "We were buried therefore with him by baptism into death, in order that, just as Christ was raised from the dead by the glory of the Father, we too might walk in newness of life. 5 For if we have been united with him in a death like his, we shall certainly be united with him in a resurrection like his."
                       },
                       {
                           "reference":  "Romans 8:11",
                           "text":  "If the Spirit of him who raised Jesus from the dead dwells in you, he who raised Christ Jesus from the dead will also give life to your mortal bodies through his Spirit who dwells in you."
                       },
                       {
                           "reference":  "1 Corinthians 6:14",
                           "text":  ""
                       },
                       {
                           "reference":  "1 Corinthians 15:12-23",
                           "text":  "Now if Christ is proclaimed as raised from the dead, how can some of you say that there is no resurrection of the dead? 13 But if there is no resurrection of the dead, then not even Christ has been raised. 14 And if Christ has not been raised, then our preaching is in vain and your faith is in vain. 15 We are even found to be misrepresenting God, because we testified about God that he raised Christ, whom he did not raise if it is true that the dead are not raised. 16 For if the dead are not raised, not even Christ has been raised. 17 And if Christ has not been raised, your faith is futile and you are still in your sins. 18 Then those also who have fallen asleep in Christ have perished. 19 If in Christ we have hope in this life only, we are of all people most to be pitied. 20 But in fact Christ has been raised from the dead, the firstfruits of those who have fallen asleep. 21 For as by a man came death, by a man has come also the resurrection of the dead. 22 For as in Adam all die, so also in Christ shall all be made alive. 23 But each in his own order: Christ the firstfruits, then at his coming those who belong to Christ."
                       },
                       {
                           "reference":  "Philippians 3:8-11",
                           "text":  "Indeed, I count everything as loss because of the surpassing worth of knowing Christ Jesus my Lord. For his sake I have suffered the loss of all things and count them as rubbish, in order that I may gain Christ 9 and be found in him, not having a righteousness of my own that comes from the law, but that which comes through faith in Christ, the righteousness from God that depends on faith— 10 that I may know him and the power of his resurrection, and may share his sufferings, becoming like him in his death, 11 that by any means possible I may attain the resurrection from the dead."
                       },
                       {
                           "reference":  "1 Thessalonians 4:13-18",
                           "text":  "But we do not want you to be uninformed, brothers, about those who are asleep, that you may not grieve as others do who have no hope. 14 For since we believe that Jesus died and rose again, even so, through Jesus, God will bring with him those who have fallen asleep. 15 For this we declare to you by a word from the Lord, that we who are alive, who are left until the coming of the Lord, will not precede those who have fallen asleep. 16 For the Lord himself will descend from heaven with a cry of command, with the voice of an archangel, and with the sound of the trumpet of God. And the dead in Christ will rise first. 17 Then we who are alive, who are left, will be caught up together with them in the clouds to meet the Lord in the air, and so we will always be with the Lord.18 Therefore encourage one another with these words."
                       },
                       {
                           "reference":  "Revelation 1:17-18",
                           "text":  "When I saw him, I fell at his feet as though dead. But he laid his right hand on me, saying, “Fear not, I am the first and the last, 18 and the living one. I died, and behold I am alive forevermore, and I have the keys of Death and Hades."
                       }
                   ]
    }
];
if (typeof window !== 'undefined') { window.GEMS_DATA = GEMS_DATA; }
if (typeof globalThis !== 'undefined') { globalThis.GEMS_DATA = GEMS_DATA; }
if (typeof module !== 'undefined' && module.exports) { module.exports = GEMS_DATA; }
